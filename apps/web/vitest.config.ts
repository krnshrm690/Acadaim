import { defineConfig } from 'vitest/config';

export default defineConfig({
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
