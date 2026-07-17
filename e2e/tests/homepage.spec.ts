import { expect, test } from '@playwright/test';

test.describe('homepage render', () => {
  test('renders the hero, DS bundle, and every marketing section', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Acadaim/);
    // The tagline appears twice (hero h1 + final-CTA h2 reuse the same copy) — take the hero's.
    await expect(page.getByRole('heading', { name: /Learn smarter/i }).first()).toBeVisible();

    // DS bundle components — these render null until the client-side bundle
    // loads, so this also proves packages/design-system's runtime bridge works.
    await expect(page.getByRole('link', { name: 'Book Free Trial' }).first()).toBeVisible();
    await expect(page.getByText('42,000+')).toBeVisible();

    const sectionHeadings = [
      'Explore what you want to master',
      'A calm path from first lesson to real progress',
      'Teachers you can trust',
      'Progress families can feel',
      'Simple, transparent pricing',
      'Questions, answered',
    ];
    for (const heading of sectionHeadings) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }

    await expect(page.getByText('© 2026 Acadaim. All rights reserved.')).toBeVisible();
  });

  test('renders without a client-side console error', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(String(error)));

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    expect(pageErrors).toEqual([]);
  });
});
