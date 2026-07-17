import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;

// Some sandboxes pre-cache a Chromium build at a fixed path instead of the
// revision this Playwright version would normally fetch. Prefer it when
// present; CI installs its own via `playwright install` and hits the
// default resolution instead.
const preInstalledChromium = '/opt/pw-browsers/chromium';
const executablePath = existsSync(preInstalledChromium) ? preInstalledChromium : undefined;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], launchOptions: { executablePath } },
    },
  ],
  webServer: {
    command: 'pnpm --filter @acadaim/web build && pnpm --filter @acadaim/web start -p 3100',
    url: baseURL,
    cwd: '../',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    // apps/web/.env has no NEXTAUTH_URL (dev runs on :3000, this server on
    // :3100) — without it, next-auth's client can't resolve an absolute API
    // URL and browser sign-in/sign-out navigations fail outright.
    env: { NEXTAUTH_URL: baseURL },
  },
});
