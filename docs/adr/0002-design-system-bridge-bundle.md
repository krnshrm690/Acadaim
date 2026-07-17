# 2. Bridge the vendored design-system bundle instead of rewriting it

Date: 2026-07-16

## Status

Accepted — flagged for revisit (see Consequences).

## Context

The Claude Design project ships the Acadaim design system as a compiled,
precompiled-JSX bundle (`_ds_bundle.js`, namespace `AcadaimDesignSystem_fced7e`)
that attaches 46 components to a `window` global and expects `React`,
`window.lucide`, and `window.Recharts` as globals. There is no per-component
source file exposed outside that bundle. Engineering Architecture §14 flags
the *original prototype's* dev-React/in-browser-Babel loading as an audit
finding to fix — but the bundle itself is already precompiled
(`React.createElement` calls, no JSX at runtime).

## Decision

`packages/design-system` loads the vendored bundle client-side, wires
production React (from npm, not a CDN dev build) plus `lucide`/`recharts`
into the globals it expects, and exposes typed wrapper components
(`packages/design-system/src/components`) instead of re-typing or forking
the 46 components. See `packages/design-system/README.md`.

## Consequences

- DS primitives only render client-side, after the bundle loads — no SSR for
  them yet. Every consumer must be (or be inside) a client component and
  provide its own pre-hydration fallback.
- This satisfies "precompiled JSX, no re-styling" but not the deeper
  "production React" goal of a from-source, SSR-able component library.
- Follow-up: once source `.jsx` per component is available (or Design
  Systems exports the bundle differently), rewrite `packages/design-system`
  as native `.tsx` modules importing through the package barrel, dropping
  `runtime.ts` and `create-ds-component.tsx` entirely.
