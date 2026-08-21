# Security

Phase 0 security baseline:

- Passwords are hashed with `scrypt` and per-password salts.
- Sessions use random opaque tokens; only token hashes are persisted.
- Session expiry is enforced server-side.
- Suspended users cannot authenticate through an existing session.
- Business membership is required before tenant access.
- Permissions are scoped through roles and explicit permission records.
- Tenant IDs must never be trusted from a client without membership validation.
- Secrets belong in environment variables or managed secret storage, never source control.
- Audit logs exist as a foundation for security-sensitive actions.

Before production, add secure HTTP-only cookie handling, CSRF protections where applicable, rate limiting, email verification flows, password reset tokens, secret rotation, monitoring, and security tests for cross-tenant access.
