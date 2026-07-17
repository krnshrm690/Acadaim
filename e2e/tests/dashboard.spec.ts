import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

async function signUp(page: Page): Promise<string> {
  const email = `e2e-dashboard-${randomUUID()}@acadaim.dev`;
  await page.goto('/signup');
  await page.getByLabel('Full name').fill('Dana Learner');
  await page.getByLabel('Email').fill(email);
  await page.getByText('Choose an account type').click();
  await page.getByText('Student', { exact: true }).click();
  await page.getByLabel('Password', { exact: true }).fill('correct horse battery staple');
  await page.getByLabel('Confirm password').fill('correct horse battery staple');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.waitForURL('**/student', { timeout: 15_000 });
  return email;
}

test.describe('dashboard — access control', () => {
  test('redirects an unauthenticated visitor to /login with a callbackUrl', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL('/login?callbackUrl=%2Fdashboard');
  });
});

test.describe('dashboard — home', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUp(page);
  });

  test('renders welcome message, quick stats, and every section', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', { name: /^Welcome back/ })).toBeVisible();
    const content = page.locator('#dashboard-content');
    await expect(content.getByText('Upcoming lessons')).toBeVisible();
    await expect(content.getByText('Completed lessons')).toBeVisible();
    await expect(content.getByText('Favourite tutors')).toBeVisible();
    await expect(content.getByText('Learning hours')).toBeVisible();

    await expect(page.getByRole('heading', { name: 'Continue learning' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recently viewed' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recommended for you' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recent activity' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Quick actions' })).toBeVisible();
  });

  test('recently viewed tutors reflect real browsing history', async ({ page }) => {
    await page.goto('/tutors/tutor-1', { waitUntil: 'domcontentloaded' });
    // Wait for the client bundle to hydrate (and its view-recording effect to
    // run) before navigating away, or the view is never actually recorded.
    await expect(page.getByRole('heading', { name: 'Elena Petrova', level: 1 })).toBeVisible();
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });

    const recentlyViewed = page.locator('section', {
      has: page.getByRole('heading', { name: 'Recently viewed' }),
    });
    await expect(recentlyViewed.getByRole('heading', { name: 'Elena Petrova' })).toBeVisible();
  });

  test('quick actions link to the right destinations', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await page.getByRole('link', { name: /View bookings/ }).click();
    await expect(page).toHaveURL('/dashboard/bookings');
  });
});

test.describe('dashboard — bookings', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUp(page);
  });

  test('groups bookings into Upcoming, Completed, and Cancelled with the right actions', async ({
    page,
  }) => {
    await page.goto('/dashboard/bookings', { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', { name: /^Upcoming/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Completed/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Cancelled/ })).toBeVisible();

    await expect(page.getByRole('button', { name: 'View' }).first()).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Reschedule' }).first()).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Cancel' }).first()).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Join Lesson' }).first()).toBeDisabled();
  });
});

test.describe('dashboard — favourites', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUp(page);
  });

  test('shows an empty state with no favourites, then the saved tutor once one is added', async ({
    page,
  }) => {
    await page.goto('/dashboard/favourites', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('No favourite tutors yet')).toBeVisible();

    await page.goto('/tutors/tutor-1', { waitUntil: 'domcontentloaded' });
    const saveButton = page.getByRole('button', { name: 'Save Tutor' }).first();
    await expect(saveButton).toBeVisible();
    await saveButton.click();
    await expect(page.getByRole('button', { name: 'Saved' }).first()).toBeVisible();

    await page.goto('/dashboard/favourites', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Elena Petrova' })).toBeVisible();
  });

  test('"Remove" clears a favourite back to the empty state', async ({ page }) => {
    await page.goto('/tutors/tutor-1', { waitUntil: 'domcontentloaded' });
    const saveButton = page.getByRole('button', { name: 'Save Tutor' }).first();
    await expect(saveButton).toBeVisible();
    await saveButton.click();
    await expect(page.getByRole('button', { name: 'Saved' }).first()).toBeVisible();

    await page.goto('/dashboard/favourites', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('No favourite tutors yet')).toBeVisible();
  });
});

test.describe('dashboard — profile', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUp(page);
  });

  test('prefills from the session and persists edits across a refresh', async ({ page }) => {
    await page.goto('/dashboard/profile', { waitUntil: 'domcontentloaded' });
    await expect(page.getByLabel('Full name')).toHaveValue('Dana Learner');

    await page.selectOption('#profile-country', 'Canada');
    await page.locator('#profile-learning-goals').fill('Improve my French.');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Profile saved.')).toBeVisible();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('#profile-country')).toHaveValue('Canada');
    await expect(page.locator('#profile-learning-goals')).toHaveValue('Improve my French.');
  });
});

test.describe('dashboard — navigation shell', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUp(page);
  });

  test('sidebar collapse state persists across a refresh', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'Collapse sidebar' }).click();
    await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible();
  });

  test('notifications panel opens and lists mock notifications', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Notifications/ }).click();
    await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible();
    await expect(page.getByText('Upcoming lesson reminder')).toBeVisible();
  });

  test('global search finds a tutor and navigates to their profile', async ({ page }) => {
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Search bookings, tutors/ }).click();
    await page.getByPlaceholder('Search bookings, tutors, notifications…').fill('Elena Petrova');
    await page.getByText('Elena Petrova').click();
    await expect(page).toHaveURL(/\/tutors\/tutor-1$/);
  });
});
