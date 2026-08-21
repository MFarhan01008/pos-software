# Architecture

The platform starts as a modular monolith using Next.js, TypeScript, PostgreSQL, and Prisma. Module boundaries are represented by folders and service functions rather than deployable microservices.

## Phase 0 boundaries

- `auth`: password hashing, sessions, authentication input validation.
- `business`: tenant membership and access checks.
- `db`: Prisma client lifecycle.
- `prisma`: PostgreSQL schema and migrations.

The authenticated request path is intentionally: authenticated user -> business membership -> permission -> tenant/resource ownership -> action. The database schema makes `businessId` explicit on tenant-owned foundation resources.

## Decisions

- PostgreSQL is authoritative for server state; browser-local Zustand state remains presentation/offline-demo state until the commerce modules are migrated.
- Prisma is the ORM and migration authority.
- Passwords use Node.js `scrypt` with per-password random salts; plaintext passwords are never persisted.
- Sessions persist only a SHA-256 hash of a random opaque token. The raw token is returned only to the authentication layer for secure cookie handling.
- Plan limits are stored as JSON on `Plan` so subscription rules remain configurable rather than scattered through application code.
- Full commerce entities are intentionally introduced in later feature migrations; Phase 0 establishes authentication, tenants, RBAC, subscriptions, and audit foundations without prematurely implementing POS or payments.
