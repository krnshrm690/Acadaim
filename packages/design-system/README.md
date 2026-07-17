# @acadaim/design-system

Binds the frozen Acadaim design system (tokens + the 46-component bundle,
namespace `AcadaimDesignSystem_fced7e`) from the Claude Design project into
`apps/web`. **Never re-styled or forked** — see Design Tokens.md and
Component Library.md in the source design project for the canonical spec.

## What's here

- `tokens/*.css`, `styles.css` — the token CSS, copied verbatim from the
  design project. When code and the design project disagree, the design
  project is the source of truth and this copy is the defect.
- `vendor/ds-bundle.js` — the compiled component bundle, copied verbatim.
  Plain JS (`React.createElement` calls — no JSX/Babel at runtime), but it
  expects `React`, `window.lucide`, and `window.Recharts` as globals and
  attaches every component to `window.AcadaimDesignSystem_fced7e`. Do not
  hand-edit; re-sync from the design project if it changes upstream.
- `src/runtime.ts` — the only place those globals get set. Installs
  production React (from the npm packages, not a CDN dev build) plus
  `lucide`/`recharts`, then evaluates the vendored bundle for its side
  effect of populating the global namespace.
- `src/create-ds-component.tsx` + `src/components/` — typed React wrappers.
  17 of the 46 components have hand-written prop interfaces (transcribed
  from the bundle's own destructured signatures); the rest are exported
  through the same factory with a generic `DsComponentProps` until they're
  actually consumed by a screen — extend `components/types.ts` at that point.
- `src/theme/ThemeProvider.tsx` — light/dark switch. The frozen token set is
  light-only today; dark resolves to the same values until Design Systems
  ships a dark ramp (see the file's doc comment).

## Storybook

`apps/storybook` has a story for every one of the 46 components (`apps/storybook/stories/<group>/<Name>.stories.tsx`), grouped to match this package's own `components/` layout. Its `.storybook/preview.tsx` decorator waits on the same `loadDesignSystemBundle()` bridge documented below before rendering, and `.storybook/main.ts` disables Vite's CSS code-splitting to work around a Storybook 8 static-build bug (dynamically-preloaded CSS chunks intermittently failing to load — see that file's comment). Run `pnpm --filter @acadaim/storybook dev` locally or `build` for the static export CI checks.

## Known gap (tracked, not silently patched)

The bundle only renders client-side, after the browser evaluates it — there
is no SSR for DS primitives yet. Engineering Architecture §14 flags this
exact prototype pattern ("ship production React + precompiled JSX — retire
the prototype's dev-React/in-browser Babel") as an audit finding for a
follow-up pass: rewriting the 46 components as native `.tsx` modules that
import through the package barrel instead of a vendored global-attaching
script. Until then, anything using a `Ds*` export must be a client
component and should provide its own loading fallback (skeleton/empty) for
the pre-hydration frame.
