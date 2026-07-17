# Acadaim

Aim Higher. Learn Smarter. — an international tutoring platform, built as a
Turborepo monorepo per `Repository Build Order.md` and `Engineering
Architecture.html` in the source Claude Design project.

## Status

This is the **Foundation & Platform** epic (Repository Build Order Phases
1–4), verified end-to-end: install, typecheck, lint, test, and build all
pass; the marketing homepage renders through the real design-system bundle
in a browser; a Prisma migration applies cleanly against Postgres.

**Built:**
- Monorepo tooling — pnpm workspaces, Turborepo, shared `tsconfig`/ESLint/Prettier/Tailwind preset (`packages/config`).
- Shared libraries — `packages/types` (Result shape, error codes, Zod domain schemas), `packages/utils`, `packages/analytics` (tracking-plan wrapper).
- `packages/design-system` — the frozen Acadaim design system (tokens + 46-component bundle) bound into a typed React layer. See its README for how, and the one real gap it documents (client-only rendering until the bundle is rewritten from source).
- `apps/web` — Next.js 14 App Router bootstrap: route groups mirroring the IA (`(marketing)`/`(auth)`/`(booking)`/`(app)`), theme provider, middleware stub, and a real marketing homepage built from the frozen `Acadaim Homepage.html` design.
- `packages/db` — Prisma schema, step 1 (identity: accounts/users/tutor_profiles/students), migrated and seeded against local Postgres.
- CI pipeline (`.github/workflows/ci.yml`) implementing the 8-stage gate from Engineering Standards §10 (stage 6, E2E/a11y, is a placeholder — no Playwright suite exists yet).
- `docs/adr`, `docs/runbooks`, `infra/terraform` skeletons.

**Not built** (see `Repository Build Order.md` for the full sequence):
auth (`packages/auth`, Epic B), payments (Epic E), the rest of the DB schema
(catalog/scheduling/learning/comms), the booking wizard, teacher/parent/admin
dashboards, the learning platform and lesson room, the AI tutor, mobile
retrofit, and E2E/a11y test suites. The auth/booking/app route groups exist
as stub pages so the IA resolves, not as working features.

## Getting started

```bash
pnpm install
pnpm --filter @acadaim/db migrate:dev   # needs a local Postgres; see packages/db/README.md
pnpm dev
```

## Repo layout

See `Repository Build Order.md` (in the source design project) for the
frozen target shape. Today's tree:

```
acadaim/
├─ apps/web/           # Next.js app
├─ packages/
│  ├─ config/          # shared tsconfig, eslint, prettier, tailwind preset
│  ├─ types/            # cross-package types + Zod schemas
│  ├─ utils/            # currency, date, id helpers
│  ├─ analytics/        # event-tracking wrapper + tracking plan
│  ├─ design-system/    # bound design-system tokens + component bundle
│  └─ db/               # Prisma schema, migrations, seed
├─ infra/terraform/     # unprovisioned resource shape
├─ docs/adr/, docs/runbooks/
└─ .github/workflows/ci.yml
```
