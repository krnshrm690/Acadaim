import { expect, test } from '@playwright/test';

test.describe('tutor profile — render', () => {
  test('renders hero, about, subjects, timeline, statistics, reviews, availability, and similar tutors', async ({
    page,
  }) => {
    await page.goto('/tutors/tutor-1');

    await expect(page.getByRole('heading', { name: 'Elena Petrova', level: 1 })).toBeVisible();
    await expect(
      page
        .getByRole('heading', { name: 'Elena Petrova', level: 1 })
        .locator('..')
        .getByText('Verified'),
    ).toBeVisible();

    await expect(page.getByRole('heading', { name: /^About Elena/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Biography' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Teaching philosophy' })).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Subjects taught' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Experience & qualifications' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Track record' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Student reviews' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Weekly availability' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Similar tutors' })).toBeVisible();

    // Breadcrumb
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Find a Tutor' })).toBeVisible();
  });

  test('returns a 404 for an unknown tutor id', async ({ page }) => {
    const response = await page.goto('/tutors/not-a-real-tutor', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(404);
  });

  test('renders dynamic SEO metadata and JSON-LD', async ({ page }) => {
    await page.goto('/tutors/tutor-1');

    await expect(page).toHaveTitle(/Elena Petrova/);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', 'https://acadaim.example.com/tutors/tutor-1');

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    const parsed = JSON.parse(jsonLd ?? '{}');
    const types = parsed['@graph'].map((node: { '@type': string }) => node['@type']);
    expect(types).toEqual(
      expect.arrayContaining(['Person', 'EducationalOrganization', 'BreadcrumbList']),
    );
  });
});

test.describe('tutor profile — CTAs', () => {
  test('"Book Trial Lesson" redirects a guest to sign-up', async ({ page }) => {
    await page.goto('/tutors/tutor-1');
    await page.getByRole('button', { name: 'Book Trial Lesson' }).first().click();
    await expect(page).toHaveURL('/signup');
  });

  test('"Save Tutor" toggles and persists across a reload via localStorage', async ({ page }) => {
    await page.goto('/tutors/tutor-1');

    const saveButton = page.getByRole('button', { name: 'Save Tutor' }).first();
    await expect(saveButton).toBeVisible();
    await saveButton.click();
    await expect(page.getByRole('button', { name: 'Saved' }).first()).toBeVisible();

    await page.reload();
    await expect(page.getByRole('button', { name: 'Saved' }).first()).toBeVisible();
  });

  test('"Message Tutor" is disabled', async ({ page }) => {
    await page.goto('/tutors/tutor-1');
    await expect(page.getByRole('button', { name: 'Message Tutor' })).toBeDisabled();
  });
});
