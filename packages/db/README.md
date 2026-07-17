# @acadaim/db

Prisma schema + typed client — Repository Build Order Phase 4.

## Status

Step 1 (identity) only: `accounts`, `users`, `tutor_profiles`, `students`.
Verified end-to-end against a local Postgres 16 instance: `prisma migrate
dev` applies cleanly, `prisma generate` produces a typed client, and
`prisma/seed.ts` round-trips one account per role.

Catalog, scheduling, learning, comms/commerce, and `audit_log` are the next
steps per Repository Build Order.md §Phase 4 — build them in that order; each
migration should stay expand/contract per Engineering Standards §7.

## Local setup

```bash
cp .env.example .env   # point DATABASE_URL at a local Postgres
pnpm --filter @acadaim/db migrate:dev
pnpm --filter @acadaim/db seed
```
