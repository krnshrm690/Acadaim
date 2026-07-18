import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Next resolves the `@/*` path alias (tsconfig.json) via its own webpack
  // config — Vitest never goes through that, so it needs the same alias
  // declared here or any test importing via `@/...` fails to resolve.
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  // Next's tsconfig sets "jsx": "preserve" (Next/SWC does the real JSX
  // transform at build time) — Vitest's esbuild pipeline needs its own
  // explicit setting instead, since it never goes through Next's compiler.
  esbuild: {
    jsx: 'automatic',
  },
  test: {
    environment: 'jsdom',
    passWithNoTests: true,
    setupFiles: ['./vitest.setup.ts'],
  },
});
