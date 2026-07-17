import { expect, test } from '@playwright/test';

test.describe('basic navigation', () => {
  test('homepage navbar CTA navigates to the trial booking stub', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Book Trial' }).click();
    await expect(page).toHaveURL('/trial');
    await expect(page.getByText('Trial booking wizard is not wired up yet')).toBeVisible();
  });

  for (const route of [
    '/',
    '/login',
    '/signup',
    '/forgot-password',
    '/trial',
    '/book',
    '/student',
    '/dashboard',
    '/tutors',
    '/tutors/tutor-1',
    '/ds-check',
  ]) {
    test(`${route} resolves without a 404`, async ({ page }) => {
      // domcontentloaded, not the default 'load': the page's CSS pulls
      // Google Fonts from a CDN, and a slow/blocked font fetch shouldn't
      // make a route-resolution check flaky — only the HTTP status matters here.
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status()).toBe(200);
    });
  }

  test('marketing nav links point at in-page sections that exist', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Subjects' }).click();
    await expect(page).toHaveURL('/#subjects');
    await expect(
      page.getByRole('heading', { name: 'Explore what you want to master' }),
    ).toBeVisible();
  });
});
