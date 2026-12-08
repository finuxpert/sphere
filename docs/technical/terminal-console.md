# Terminal Console — DEV development checkpoint

Status: draft, not approved for deployment. PROD ON HOLD.

The browser administrator identity is `admin`; it is not an OS account.
The gateway uses one fixed, non-root Linux SSH identity on 127.0.0.1.
This first increment implements a server-side WebSocket authentication
and PTY relay; frontend, packaging, integration tests and runtime approval
are still required. No database migration.

## Required deployment boundary (not yet provisioned)

- Separate non-root gateway user and service, loopback port 8095.
- One worker only: in-memory concurrency and rate limits are process-local.
- HTTPS/WSS, exact allowed origin and an explicit approved management
  network allowlist at Nginx. Do not expose the WebSocket publicly.
- A separately provisioned non-root SSH identity without sudo, privileged
  groups, production credentials or access to PROD release paths.
- Dedicated SSH key and verified host key under /etc/sphere/terminal-dev;
  restrict authorized_keys against forwarding and agent use.
- Set SPHERE_TERMINAL_ORIGIN, SPHERE_TERMINAL_SSH_USER and
  SPHERE_TERMINAL_PASSWORD_HASH in protected runtime configuration.
  The verifier uses scrypt (n=32768, r=8, p=1, 32-byte output) and a random
  16-byte salt, encoded as salt_hex:digest_hex. No default password.
- Never log passwords, terminal input or terminal output by default.
- Validate isolation on the shared DEV/PROD host before exposing any shell.
  Service isolation alone does not establish filesystem/network isolation.

## Outstanding gates

- Lock and review xterm dependencies; lazy-load frontend only in DEV.
- Verify authentication rejection, lockout, origin enforcement, PTY lifecycle,
  disconnect cleanup, input/output, resize, clipboard and iPad UI.
- Review process privileges, resource limits, Nginx allowlist and SSH policy.
- Create guarded deployment and rollback procedure.
- Run GitHub CI, review PR and separately approve DEV deployment.

Do not deploy this checkpoint.
