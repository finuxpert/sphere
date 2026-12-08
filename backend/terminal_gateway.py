"""DEV-only terminal gateway. No shell or SSH target supplied by the browser."""
import asyncio
import fcntl
import hashlib
import hmac
import json
import logging
import os
import pty
import re
import signal
import struct
import subprocess
import termios
import time

from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
LOG = logging.getLogger("uvicorn.error")
SESSION_LIMIT = 1
IDLE_SECONDS = 900
MAX_SECONDS = 3600
MAX_INPUT = 16384
active = 0
failures = 0
blocked_until = 0.0


def settings():
    origin = os.environ["SPHERE_TERMINAL_ORIGIN"]
    target = os.environ["SPHERE_TERMINAL_SSH_USER"]
    if not origin.startswith("https://") or not re.fullmatch(r"[a-z_][a-z0-9_-]{0,31}", target) or target == "root":
        raise ValueError("Invalid terminal configuration")
    salt, digest = os.environ["SPHERE_TERMINAL_PASSWORD_HASH"].split(":")
    salt, digest = bytes.fromhex(salt), bytes.fromhex(digest)
    if len(salt) != 16 or len(digest) != 32:
        raise ValueError("Invalid password verifier")
    return origin, target, salt, digest


def verify(password, salt, digest):
    if not isinstance(password, str) or len(password) > 256:
        return False
    candidate = hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=1, dklen=32, maxmem=67108864)
    return hmac.compare_digest(candidate, digest)


def resize(fd, rows, cols):
    if type(rows) is not int or type(cols) is not int or not (5 <= rows <= 200 and 20 <= cols <= 400):
        raise ValueError("Invalid terminal dimensions")
    fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack("HHHH", rows, cols, 0, 0))


def ssh_command(target):
    return ["/usr/bin/ssh", "-tt", "-F", "/dev/null", "-o", "BatchMode=yes",
            "-o", "StrictHostKeyChecking=yes", "-o", "ClearAllForwardings=yes",
            "-o", "ForwardAgent=no", "-o", "ForwardX11=no",
            "-o", "IdentitiesOnly=yes", "-o", "IdentityFile=/etc/sphere/terminal-dev/id_ed25519",
            "-o", "UserKnownHostsFile=/etc/sphere/terminal-dev/known_hosts",
            "-o", "ConnectTimeout=10", "-o", "ServerAliveInterval=30",
            "-o", "ServerAliveCountMax=2", target + "@127.0.0.1"]


@app.websocket("/ws")
async def terminal(ws: WebSocket):
    global active, failures, blocked_until
    try:
        origin, target, salt, digest = settings()
    except (KeyError, ValueError):
        await ws.close(code=1013)
        return
    if ws.headers.get("origin") != origin or active >= SESSION_LIMIT or time.monotonic() < blocked_until:
        await ws.close(code=1008)
        return
    active += 1
    master = slave = None
    proc = None
    tasks = []
    authenticated = False
    try:
        await ws.accept()
        raw = await asyncio.wait_for(ws.receive_text(), 15)
        if len(raw) > 4096:
            await ws.close(code=1009)
            return
        credentials = json.loads(raw)
        if not isinstance(credentials, dict):
            raise ValueError("Invalid credentials")
        valid = await asyncio.to_thread(verify, credentials.get("password"), salt, digest)
        if credentials.get("username") != "admin" or not valid:
            failures += 1
            if failures >= 5:
                blocked_until = time.monotonic() + 900
                failures = 0
            LOG.warning("terminal-dev authentication rejected")
            await ws.close(code=1008)
            return
        del credentials, raw
        failures = 0
        authenticated = True
        LOG.info("terminal-dev admin authenticated")
        master, slave = pty.openpty()
        resize(master, 24, 80)
        proc = subprocess.Popen(ssh_command(target), stdin=slave, stdout=slave, stderr=slave,
                                start_new_session=True, close_fds=True,
                                env={"PATH": "/usr/bin:/bin", "HOME": os.path.expanduser("~"), "TERM": "xterm-256color", "LANG": "C.UTF-8"})
        os.close(slave)
        slave = None
        os.set_blocking(master, False)
        await ws.send_json({"type": "ready"})
        started = last_input = time.monotonic()

        async def output():
            while proc.poll() is None:
                try:
                    data = os.read(master, 16384)
                except BlockingIOError:
                    await asyncio.sleep(0.025)
                    continue
                except OSError:
                    return
                if not data:
                    return
                await ws.send_bytes(data)

        async def input_loop():
            nonlocal last_input
            while True:
                raw = await ws.receive_text()
                if len(raw) > MAX_INPUT * 2:
                    raise ValueError("Oversized message")
                msg = json.loads(raw)
                if msg.get("type") == "resize":
                    resize(master, msg.get("rows"), msg.get("cols"))
                elif msg.get("type") == "input":
                    data = msg.get("data")
                    if not isinstance(data, str) or len(data.encode()) > MAX_INPUT:
                        raise ValueError("Invalid input")
                    pending = memoryview(data.encode())
                    while pending:
                        try:
                            pending = pending[os.write(master, pending):]
                        except BlockingIOError:
                            await asyncio.sleep(0.025)
                    last_input = time.monotonic()
                else:
                    raise ValueError("Unknown message")

        async def deadline():
            while time.monotonic() - started < MAX_SECONDS and time.monotonic() - last_input < IDLE_SECONDS:
                await asyncio.sleep(1)

        tasks = [asyncio.create_task(fn()) for fn in (output, input_loop, deadline)]
        done, _ = await asyncio.wait(tasks, return_when=asyncio.FIRST_COMPLETED)
        for task in done:
            task.result()
    except (WebSocketDisconnect, asyncio.TimeoutError, ValueError, TypeError, AttributeError, OSError, RuntimeError):
        pass
    finally:
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        if proc is not None:
            try:
                os.killpg(proc.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            await asyncio.to_thread(proc.wait)
        for fd in (master, slave):
            if fd is not None:
                os.close(fd)
        active -= 1
        if authenticated:
            LOG.info("terminal-dev admin session closed")
        try:
            await ws.close()
        except (RuntimeError, WebSocketDisconnect):
            pass
