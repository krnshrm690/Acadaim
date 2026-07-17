import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // Unit tests here never open a real connection (PrismaClient is lazy),
    // so a syntactically valid but unreachable URL is enough — no service needed.
    env: {
      DATABASE_URL: 'postgresql://unit-test:unit-test@localhost:5432/unit_test_unreachable',
    },
  },
});
