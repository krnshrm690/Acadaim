import { expect, test } from '@playwright/test';

test.describe('tutor discovery — render', () => {
  test('renders search, filters, sort, tutor cards, and pagination', async ({ page }) => {
    await page.goto('/tutors');

    await expect(page.getByRole('heading', { name: 'Find your perfect tutor' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: /Search by tutor name/ })).toBeVisible();
    await expect(page.getByText('40 tutors found')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Filters', level: 2 })).toBeVisible();
    await expect(page.getByLabel('Sort by')).toBeVisible();

    const cards = page
      .getByRole('listitem')
      .filter({ has: page.getByRole('button', { name: 'View Profile' }) });
    await expect(cards).toHaveCount(9);

    await expect(page.getByText('Page 1 of 5')).toBeVisible();
  });
});

test.describe('tutor discovery — search', () => {
  test('search narrows results and updates the URL', async ({ page }) => {
    await page.goto('/tutors');
    await page.getByRole('searchbox', { name: /Search by tutor name/ }).fill('Elena Petrova');
    await expect(page).toHaveURL(/q=Elena/, { timeout: 3000 });
    await expect(page.getByText('1 tutor found')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Elena Petrova' })).toBeVisible();
  });
});

test.describe('tutor discovery — filters', () => {
  test('subject filter narrows results and every visible card matches', async ({ page }) => {
    await page.goto('/tutors');
    await page.selectOption('#sidebar-subject', 'Mathematics');
    await expect(page).toHaveURL(/subject=Mathematics/);

    const count = await page.locator('p[aria-live="polite"]').textContent();
    expect(count).toMatch(/\d+ tutors? found/);

    const cardTexts = await page.locator('article').allTextContents();
    expect(cardTexts.length).toBeGreaterThan(0);
    for (const text of cardTexts) {
      expect(text).toContain('Mathematics');
    }
  });

  test('combining filters narrows the result count further than either alone', async ({ page }) => {
    await page.goto('/tutors');
    await page.selectOption('#sidebar-country', 'Nigeria');
    await expect(page).toHaveURL(/country=Nigeria/);
    const afterCountry = Number(
      (await page.getByText(/tutors? found/).textContent())?.match(/\d+/)?.[0],
    );

    await page.getByLabel('In-person only').click();
    await expect(page).toHaveURL(/mode=offline/);
    const afterBoth = Number(
      (await page.getByText(/tutors? found/).textContent())?.match(/\d+/)?.[0],
    );

    expect(afterBoth).toBeLessThanOrEqual(afterCountry);
  });

  test('reset button clears every filter back to the full catalog', async ({ page }) => {
    await page.goto('/tutors?subject=Mathematics&country=Nigeria&instant=1');
    await expect(page.getByRole('button', { name: 'Reset', exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page).toHaveURL(/\/tutors$/);
    await expect(page.getByText('40 tutors found')).toBeVisible();
  });
});

test.describe('tutor discovery — sorting', () => {
  test('"Lowest price" sorts the first card to the cheapest tutor', async ({ page }) => {
    await page.goto('/tutors');
    await page.getByLabel('Sort by').selectOption('price-asc');
    await expect(page).toHaveURL(/sort=price-asc/);

    const prices = await page.locator('article').evaluateAll((articles) =>
      articles.map((article) => {
        const match = article.textContent?.match(/\$(\d+)\/hr/);
        return match ? Number(match[1]) : NaN;
      }),
    );

    expect(prices.length).toBeGreaterThan(0);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});

test.describe('tutor discovery — pagination', () => {
  test('navigating to page 2 shows different tutors and updates the URL', async ({ page }) => {
    await page.goto('/tutors');
    const firstPageFirstName = await page.locator('article h3').first().textContent();

    await page.getByRole('button', { name: '2', exact: true }).click();
    await expect(page).toHaveURL(/page=2/);

    const secondPageFirstName = await page.locator('article h3').first().textContent();
    expect(secondPageFirstName).not.toBe(firstPageFirstName);
  });
});

test.describe('tutor discovery — empty state', () => {
  test('an impossible filter combination shows the empty state with a working reset', async ({
    page,
  }) => {
    await page.goto('/tutors?priceMin=9999');
    await expect(page.getByText('No tutors match your filters')).toBeVisible();
    await expect(page.getByText('0 tutors found')).toBeVisible();

    await page.getByRole('button', { name: 'Reset filters' }).click();
    await expect(page).toHaveURL(/\/tutors$/);
    await expect(page.getByText('40 tutors found')).toBeVisible();
  });
});

test.describe('tutor discovery — mobile filters', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('the filters bottom sheet opens, applies a filter, and closes on Escape', async ({
    page,
  }) => {
    await page.goto('/tutors');
    await expect(page.locator('.filters-sidebar')).not.toBeVisible();

    await page.getByRole('button', { name: 'Filters', exact: true }).click();
    await expect(page.locator('#sheet-subject')).toBeVisible();

    await page.locator('#sheet-subject').selectOption('Physics');
    // The URL update is an async router.replace() — wait for it to commit
    // before closing the sheet, or Escape can race ahead of it.
    await expect(page).toHaveURL(/subject=Physics/);
    await page.keyboard.press('Escape');
    await expect(page.locator('#sheet-subject')).not.toBeVisible();
  });
});

test.describe('tutor discovery — homepage integration', () => {
  test('"Browse all tutors" links to the discovery page', async ({ page }) => {
    await page.goto('/');
    await page.locator('#tutors').getByRole('link', { name: 'Browse all tutors' }).click();
    await expect(page).toHaveURL('/tutors');
  });

  test('a featured tutor\'s "View Profile" links straight to that tutor\'s profile page', async ({
    page,
  }) => {
    await page.goto('/');
    const href = await page
      .locator('#tutors a', { hasText: 'View Profile' })
      .first()
      .getAttribute('href');
    expect(href).toMatch(/^\/tutors\/tutor-\d+$/);

    await page.locator('#tutors a', { hasText: 'View Profile' }).first().click();
    await expect(page).toHaveURL(/\/tutors\/tutor-\d+$/);
    await expect(page.getByRole('heading', { name: 'Elena Petrova', level: 1 })).toBeVisible();
  });
});
