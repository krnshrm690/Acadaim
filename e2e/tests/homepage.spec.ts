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
      'Teachers you can trust',
      'Everything you need to learn with confidence',
      'Progress families can feel',
    ];
    for (const heading of sectionHeadings) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }

    // Featured tutors — country, rate, and "View Profile" all come from
    // Sprint 1.2's custom tutor card, not the vendored DsTutorCard. Scoped to
    // #tutors: "United Kingdom" is also a <select> option in the hero search.
    const tutors = page.locator('#tutors');
    await expect(tutors.getByText('United Kingdom')).toBeVisible();
    await expect(tutors.getByText('$32', { exact: false })).toBeVisible();
    await expect(tutors.getByRole('link', { name: 'View Profile' }).first()).toBeVisible();

    await expect(page.getByText('© 2026 Acadaim. All rights reserved.')).toBeVisible();
  });

  test('hero search form takes visitors to the featured tutors section without a real search', async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .getByRole('searchbox', { name: 'Search tutors by name or keyword' })
      .fill('calculus');
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page).toHaveURL('/#tutors');
  });

  test('"Become a Tutor" pre-selects the teacher role on sign-up', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Become a Tutor' }).click();
    await expect(page).toHaveURL(/\/signup\?role=teacher/);
    await expect(page.getByText('Choose an account type')).not.toBeVisible();
    await expect(page.getByText('Teacher / Tutor')).toBeVisible();
  });

  test('renders without a client-side console error', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(String(error)));

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    expect(pageErrors).toEqual([]);
  });
});
