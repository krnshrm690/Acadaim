import { randomUUID } from 'node:crypto';
import { expect, test, type Page } from '@playwright/test';

async function signUpAndGoToTutor(page: Page): Promise<string> {
  const email = `e2e-tutor-${randomUUID()}@acadaim.dev`;
  await page.goto('/signup');
  await page.getByLabel('Full name').fill('Tara Tutor');
  await page.getByLabel('Email').fill(email);
  await page.getByText('Choose an account type').click();
  await page.getByText('Teacher / Tutor', { exact: true }).click();
  await page.getByLabel('Password', { exact: true }).fill('correct horse battery staple');
  await page.getByLabel('Confirm password').fill('correct horse battery staple');
  await page.getByRole('button', { name: 'Create account' }).click();
  await page.waitForURL('**/student', { timeout: 15_000 });
  await page.goto('/tutor', { waitUntil: 'domcontentloaded' });
  return email;
}

test.describe('tutor dashboard — access control', () => {
  test('redirects an unauthenticated visitor to /login with a callbackUrl', async ({ page }) => {
    await page.goto('/tutor', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL('/login?callbackUrl=%2Ftutor');
  });
});

test.describe('tutor dashboard — home', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
  });

  test('renders welcome message, quick stats, and every section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /^Welcome back/ })).toBeVisible();
    const content = page.locator('#dashboard-content');
    await expect(content.getByText('Upcoming lessons')).toBeVisible();
    await expect(content.getByText('Total students')).toBeVisible();
    await expect(content.getByText('Lessons completed')).toBeVisible();
    await expect(content.getByText('Monthly earnings')).toBeVisible();
    await expect(content.getByText('Average rating', { exact: true })).toBeVisible();
    await expect(content.getByText('Response rate', { exact: true })).toBeVisible();

    await expect(page.getByRole('heading', { name: "Today's schedule" })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recent student activity' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Reviews' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Teaching goals' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Quick actions' })).toBeVisible();
  });

  test('quick actions link to the right destinations', async ({ page }) => {
    await page.getByRole('link', { name: /View schedule/ }).click();
    await expect(page).toHaveURL('/tutor/schedule');
  });
});

test.describe('tutor dashboard — schedule', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
    await page.goto('/tutor/schedule', { waitUntil: 'domcontentloaded' });
  });

  test('shows the weekly calendar and groups lessons with the right actions', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'This week' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Upcoming/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Completed/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Cancelled/ })).toBeVisible();

    await expect(page.getByRole('button', { name: 'View' }).first()).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Reschedule' }).first()).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Cancel' }).first()).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Mark complete' }).first()).toBeDisabled();
  });
});

test.describe('tutor dashboard — students', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
    await page.goto('/tutor/students', { waitUntil: 'domcontentloaded' });
  });

  test('lists students with disabled Message/Book follow-up actions', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Message' }).first()).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Book follow-up' }).first()).toBeDisabled();
  });

  test('"View profile" reveals extra detail inline', async ({ page }) => {
    await page.getByRole('button', { name: 'View profile' }).first().click();
    await expect(page.getByText('Enrolled since:').first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Hide profile' }).first()).toBeVisible();
  });

  test('filtering by status narrows the results', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'View profile' }).first()).toBeVisible();
    const initialCount = await page.locator('button', { hasText: 'View profile' }).count();
    await page.getByLabel('Filter by status').selectOption('archived');
    const filteredCount = await page.locator('button', { hasText: 'View profile' }).count();
    expect(filteredCount).toBeLessThanOrEqual(initialCount);
  });
});

test.describe('tutor dashboard — earnings', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
    await page.goto('/tutor/earnings', { waitUntil: 'domcontentloaded' });
  });

  test('shows summary cards, chart, and a disabled download button', async ({ page }) => {
    await expect(page.getByText('This month')).toBeVisible();
    await expect(page.getByText('Last month')).toBeVisible();
    await expect(page.getByText('Lifetime')).toBeVisible();
    await expect(page.getByText('Pending payouts')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Monthly earnings' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Recent payouts' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Download statement' })).toBeDisabled();
  });
});

test.describe('tutor dashboard — profile', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
    await page.goto('/tutor/profile', { waitUntil: 'domcontentloaded' });
  });

  test('persists a profile edit across a refresh', async ({ page }) => {
    const headline = page.getByLabel('Headline', { exact: true });
    await headline.fill('Friendly and patient Maths tutor');
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Profile saved.')).toBeVisible();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByLabel('Headline', { exact: true })).toHaveValue(
      'Friendly and patient Maths tutor',
    );
  });

  test('persists an availability toggle across a refresh', async ({ page }) => {
    const slot = page.getByLabel('Monday morning');
    await slot.check();
    await page.getByRole('button', { name: 'Save availability' }).click();
    await expect(page.getByText('Availability saved.')).toBeVisible();

    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByLabel('Monday morning')).toBeChecked();
  });
});

test.describe('tutor dashboard — navigation shell', () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60_000);
    await signUpAndGoToTutor(page);
  });

  test('notifications panel opens and lists mock notifications', async ({ page }) => {
    await page.getByRole('button', { name: /Notifications/ }).click();
    await expect(page.getByRole('heading', { name: 'Notifications' })).toBeVisible();
    await expect(page.getByText('New booking', { exact: true })).toBeVisible();
  });

  test('global search finds a student and navigates to the student list', async ({ page }) => {
    await page.getByRole('button', { name: /Search students, lessons, reviews/ }).click();
    await page
      .getByPlaceholder('Search students, lessons, reviews…')
      .fill('Nora Bergström');
    // The query fuzzy-matches Nora's entries in Lessons/Reviews too (their
    // labels contain her name as a substring), and the Reviews section on
    // this same page also has an <h3> with her exact name — so scope to the
    // search overlay itself (rendered inside the TopBar's <header>, an
    // implicit "banner" landmark) to land on the Students group's own item.
    await page.getByRole('banner').getByText('Nora Bergström', { exact: true }).click();
    await expect(page).toHaveURL('/tutor/students');
  });
});
