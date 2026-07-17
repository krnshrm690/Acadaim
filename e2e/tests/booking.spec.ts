import { expect, test } from '@playwright/test';

async function fillBookingForm(page: import('@playwright/test').Page) {
  await page.locator('.availability-date-button').first().click();
  await page.locator('.availability-time-button').first().click();
  await page.locator('#booking-start-date').fill('2026-08-01');
  await page.locator('input[aria-label="Preferred language"]').fill('English');
  await page.locator('input[aria-label="Learning goals"]').fill('Pass my exam next term.');
}

test.describe('booking — full journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/book?tutorId=tutor-1');
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book?tutorId=tutor-1');
  });

  test('completes book → review → confirmation and survives a refresh', async ({ page }) => {
    // A reload under parallel worker load can run past the default 30s here.
    test.setTimeout(60_000);
    await expect(
      page.getByRole('heading', { name: 'Book a lesson with Elena Petrova' }),
    ).toBeVisible();

    await fillBookingForm(page);
    await page.getByRole('button', { name: 'Continue to Review' }).click();

    await expect(page).toHaveURL(/\/book\/review$/);
    await expect(page.getByRole('heading', { name: 'Review your booking' })).toBeVisible();
    await expect(page.getByText('Elena Petrova')).toBeVisible();
    await expect(page.getByText('Total')).toBeVisible();

    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    await expect(page).toHaveURL(/\/book\/confirmation$/);
    await expect(page.getByRole('heading', { name: 'Booking confirmed!' })).toBeVisible();
    await expect(page.getByText(/Booking ID BK-/)).toBeVisible();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Booking confirmed!' })).toBeVisible();
    await expect(page.getByText(/Booking ID BK-/)).toBeVisible();
  });

  test('draft form values survive a page refresh mid-fill', async ({ page }) => {
    test.setTimeout(60_000);
    await page.locator('input[aria-label="Preferred language"]').fill('Spanish');
    await page.locator('input[aria-label="Learning goals"]').fill('Conversational fluency.');

    await page.reload({ waitUntil: 'domcontentloaded' });

    await expect(page.locator('input[aria-label="Preferred language"]')).toHaveValue('Spanish');
    await expect(page.locator('input[aria-label="Learning goals"]')).toHaveValue(
      'Conversational fluency.',
    );
  });

  test('"Back" on the review page returns to the form with values preserved', async ({ page }) => {
    await fillBookingForm(page);
    await page.getByRole('button', { name: 'Continue to Review' }).click();
    await expect(page).toHaveURL(/\/book\/review$/);

    await page.getByRole('button', { name: 'Back' }).click();
    // Back navigates to plain /book — the form resumes from the saved draft
    // (which still carries tutorId), so no query param is needed for this.
    await expect(page).toHaveURL(/\/book$/);
    await expect(page.locator('input[aria-label="Preferred language"]')).toHaveValue('English');
  });
});

test.describe('booking — validation', () => {
  test('prevents incomplete submission and shows field errors', async ({ page }) => {
    await page.goto('/book?tutorId=tutor-1');
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book?tutorId=tutor-1');

    await page.getByRole('button', { name: 'Continue to Review' }).click();

    await expect(page).toHaveURL(/\/book\?tutorId=tutor-1$/);
    await expect(page.getByText('Tell the tutor what you want to achieve.')).toBeVisible();
    await expect(page.getByText('Select an available date.')).toBeVisible();
  });
});

test.describe('booking — guard rails', () => {
  test('/book with no tutor selected and no draft shows an empty state', async ({ page }) => {
    await page.goto('/book');
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book');

    await expect(page.getByText('Select a tutor to start booking')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse tutors' })).toBeVisible();
  });

  test('/book/review with no saved draft redirects back to /book', async ({ page }) => {
    await page.goto('/book');
    await page.evaluate(() => window.localStorage.clear());

    await page.goto('/book/review');
    await expect(page).toHaveURL(/\/book$/);
  });

  test('/book/confirmation with no confirmed booking shows an empty state', async ({ page }) => {
    await page.goto('/book');
    await page.evaluate(() => window.localStorage.clear());

    await page.goto('/book/confirmation');
    await expect(page.getByText('No recent booking found')).toBeVisible();
  });
});

test.describe('booking — accessibility', () => {
  test('date and time slots are reachable and selectable via keyboard', async ({ page }) => {
    await page.goto('/book?tutorId=tutor-1');
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book?tutorId=tutor-1');

    const firstDateButton = page.locator('.availability-date-button').first();
    await firstDateButton.focus();
    await expect(firstDateButton).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(firstDateButton).toHaveAttribute('aria-pressed', 'true');

    const firstTimeButton = page.locator('.availability-time-button').first();
    await firstTimeButton.focus();
    await page.keyboard.press('Enter');
    await expect(firstTimeButton).toHaveAttribute('aria-pressed', 'true');
  });
});
