# 3. Design System v1.0 → v1.0.1 token upgrade

Date: 2026-07-17

## Status

Accepted

## Context

The Sprint 0.5 axe audit found 13+ real WCAG 2.1 AA color-contrast
violations, all tracing back to color choices in the vendored design-system
bundle (white text on Emerald-500 buttons/badges, `--text-secondary` on
`--bg-surface-secondary`, etc.) — flagged in the Sprint 0.5 Validation
Report as a design-system defect to send back upstream, not something to
patch locally. Design Systems shipped v1.0.1 in response: an accessibility
remediation release scoped to **color tokens only**, verified against the
source design project's own changelog (Design Tokens.md, Color System.md
§18) before applying anything here.

## Decision

Synced exactly the approved v1.0.1 diff, nothing else:

1. `tokens/colors.css` — three changes, existing ramp steps only, no new
   hue, no ramp value added or changed:
   - `--text-secondary`: `--neutral-500` (`#64748B`) → `--neutral-600`
     (`#475569`). Fixes secondary text on `--bg-surface-secondary`
     (4.35:1 → 6.86:1).
   - Legacy `--emerald-700`: `--accent-600` (`#0F9E70`) → `--accent-700`
     (`#047857`). Fixes the accent/Verified-badge text on
     `--bg-accent-subtle` (3.01:1 → 4.84:1).
   - New semantic `--text-on-accent` = `--primary-900` (`#0F172A`).
2. `vendor/ds-bundle.js` — the one line the upstream changelog says moves
   with the tokens: the accent Button variant's label color switched from
   `--text-inverse` (white) to the new `--text-on-accent` (navy), fixing
   white-on-`#10B981` (2.54:1 → 7.14:1). Confirmed via diff against the
   previous vendored copy: **exactly one line changed**, nothing else in
   the 46-component bundle moved.
3. `packages/config/tailwind-preset.js` — added a `text-on-accent` utility
   mapping alongside the existing `text-secondary`/`text-inverse` entries,
   for consistency. Purely additive.

Explicitly **not** done: no component API changes (props, variants,
behavior all identical), no new components, no changes to
typography/spacing/effects/layout/base tokens (diffed all five against the
source project — byte-identical net of pre-existing comment-formatting
differences from the original v1.0 vendoring), no hand-edits to the
vendored bundle beyond re-syncing the one upstream-changed line.

## Consequences

- The 13 homepage + 1 `/ds-check` axe violations from the Sprint 0.5 report
  should now resolve (or be substantially reduced) — see the Design System
  Upgrade Report for the actual re-run results.
- `--emerald-600` (legacy) still resolves to `--accent-500` and is
  unchanged; only the `700` legacy alias moved.
- Dark mode remains a specification only (Color System §8) — not shipped,
  not touched by this upgrade.
