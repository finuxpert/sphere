"""Offline checks; never open a real SSH session."""
import hashlib
import os
import unittest
from unittest.mock import patch

from backend.terminal_gateway import settings, verify, ssh_command


class TerminalGatewayTests(unittest.TestCase):
    def setUp(self):
        self.salt = bytes(range(16))
        self.digest = hashlib.scrypt(b"test-only-password", salt=self.salt,
                                     n=32768, r=8, p=1, dklen=32, maxmem=67108864)
        self.env = {
            "SPHERE_TERMINAL_ORIGIN": "https://dev.example.invalid",
            "SPHERE_TERMINAL_SSH_USER": "terminaloperator",
            "SPHERE_TERMINAL_PASSWORD_HASH": self.salt.hex() + ":" + self.digest.hex(),
        }

    def test_password_verification(self):
        self.assertTrue(verify("test-only-password", self.salt, self.digest))
        self.assertFalse(verify("wrong", self.salt, self.digest))
        self.assertFalse(verify(None, self.salt, self.digest))
        self.assertFalse(verify("x" * 257, self.salt, self.digest))

    def test_settings(self):
        with patch.dict(os.environ, self.env, clear=True):
            self.assertEqual(settings()[1], "terminaloperator")

    def test_reject_root_and_invalid_targets(self):
        for target in ("root", "-oProxyCommand=x", "name@remote", ""):
            with patch.dict(os.environ, dict(self.env, SPHERE_TERMINAL_SSH_USER=target), clear=True):
                with self.assertRaises(ValueError):
                    settings()

    def test_ssh_target_is_local_and_host_key_is_checked(self):
        cmd = ssh_command("terminaloperator")
        self.assertEqual(cmd[-1], "terminaloperator@127.0.0.1")
        self.assertIn("StrictHostKeyChecking=yes", cmd)
        self.assertIn("ClearAllForwardings=yes", cmd)
        self.assertIn("BatchMode=yes", cmd)


if __name__ == "__main__":
    unittest.main()
