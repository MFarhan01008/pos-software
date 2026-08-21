# Architecture Decision Records

## ADR-0001 — Modular monolith for MVP

The platform uses a modular monolith rather than microservices. This follows the TRD requirement to keep the MVP maintainable and avoid premature distributed-system complexity.

## ADR-0002 — PostgreSQL + Prisma

PostgreSQL is the authoritative relational store and Prisma is the schema/migration ORM. This matches the required technology stack and gives explicit foreign keys, indexes, unique constraints, and transactions.

## ADR-0003 — Authentication primitives use Node crypto

The TRD does not mandate an authentication vendor. To avoid an unnecessary dependency, Phase 0 uses Node's built-in `scrypt` for password hashing and opaque random session tokens with hashed persistence. Provider-based OAuth/OTP/2FA remains future-ready.

## ADR-0004 — Phase 0 schema scope

Phase 0 creates the identity, tenant, RBAC, subscription, store/location foundation, and audit log. Product, inventory, order, payment, and other commerce tables are introduced with their feature migrations so concurrency and transaction rules can be tested with the feature that owns them.
