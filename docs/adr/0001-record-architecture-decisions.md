# 1. Record architecture decisions

Date: 2026-07-16

## Status

Accepted

## Context

Non-trivial technical decisions need a durable record of *why*, not just
*what* — Engineering Standards §15. The stack itself (Next.js App Router,
TypeScript strict, Prisma/Postgres, Auth.js, Server Actions, Turborepo) is
already decided in Engineering Architecture.md and is not re-litigated here;
ADRs record deltas and decisions made *during* implementation.

## Decision

We use Architecture Decision Records, as described by Michael Nygard, numbered
sequentially and never renumbered or deleted — superseded decisions get a new
ADR that references the old one.

## Consequences

Anyone implementing a feature that deviates from, or isn't covered by, the
frozen Engineering Architecture / Engineering Standards adds an ADR here in
the same PR.
