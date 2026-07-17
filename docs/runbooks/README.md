# Runbooks

Operational runbooks for on-call — one file per alert/incident class, linked
from the alert itself (Engineering Standards §12).

No services are deployed yet (Repository Build Order Phase 6+), so there is
nothing to run a runbook against. Add one here the same PR that wires up the
first alert for a new service — an alert without a linked runbook fails
review per the Definition of Done.

Planned first entries, in the order their services come online:
- `db-migration-failure.md` — Prisma migration fails in CI or on deploy.
- `booking-conflict.md` — double-booking / availability race.
- `stripe-webhook-lag.md` — webhook processing falling behind.
- `sfu-degraded.md` — lesson-room realtime service degraded.
