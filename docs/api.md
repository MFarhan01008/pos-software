# API Conventions

Phase 0 establishes the server-side security primitives used by future routes.

Every protected API must:

1. Authenticate the session.
2. Resolve the business membership.
3. Check the required permission.
4. Scope the query or mutation to the business tenant.
5. Validate resource ownership before acting.

Future public APIs will use `/api/v1/...` versioning. Mutating commerce endpoints will define idempotency requirements before implementation.
