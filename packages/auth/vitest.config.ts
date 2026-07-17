import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // bcrypt at cost 12 is deliberately slow, and this suite runs several
    // hashes concurrently (Promise.all) — the 5s default can be tight under
    // CPU contention (e.g. a shared CI runner or a busy local machine).
    testTimeout: 15_000,
  },
});
