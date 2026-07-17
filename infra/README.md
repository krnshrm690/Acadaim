# infra

Terraform for the resources Repository Build Order Phase 1 step 3 calls for:
Postgres (primary + replica), Redis, S3 + CDN, a secret store, CI runners,
and preview environments.

## Status

**Not provisioned.** `terraform/` defines the resource shape so the next
engineer (or CI, once credentials exist) has a real starting point — it has
never been `terraform apply`'d, there is no state file, and no cloud account
is wired to this repo. Do not point this at a real account without a review:
it's unreviewed Phase-1 scaffolding, not a signed-off plan.

Local development does not need any of this — `packages/db` runs against a
local Postgres (see its README) and there is no Redis dependency yet.
