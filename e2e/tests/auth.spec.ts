import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

test.describe('login page', () => {
  test('renders the sign-in form', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
  });

  test('shows a validation error instead of submitting when the fields are empty', async ({
    page,
  }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Enter your email address.')).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('shows a form-level error for the wrong password', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('admin@acadaim.dev');
    await page.getByLabel('Password', { exact: true }).fill('definitely-the-wrong-password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByText('Incorrect email or password. Please try again.')).toBeVisible();
  });
});

test.describe('sign-up page', () => {
  test('renders the sign-up form with an account-type selector', async ({ page }) => {
    await page.goto('/signup');
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
    await expect(page.getByText('Choose an account type')).toBeVisible();
  });
});

test.describe('forgot-password page', () => {
  test('renders the request form', async ({ page }) => {
    await page.goto('/forgot-password');
    await expect(page.getByRole('heading', { name: 'Reset your password' })).toBeVisible();
  });

  test('shows a generic success message after submitting a valid email', async ({ page }) => {
    await page.goto('/forgot-password');
    await page.getByLabel('Email').fill('someone@acadaim.dev');
    await page.getByRole('button', { name: 'Send reset link' }).click();
    await expect(
      page.getByText('If an account exists for that email, a reset link is on its way.'),
    ).toBeVisible();
  });
});

test.describe('protected routes', () => {
  test('redirects an unauthenticated visitor from /student to /login with a callbackUrl', async ({
    page,
  }) => {
    await page.goto('/student');
    await expect(page).toHaveURL('/login?callbackUrl=%2Fstudent');
  });
});

test.describe('sign-up → session → sign-out round trip', () => {
  test('creates an account, lands signed in, and can sign out', async ({ page }) => {
    const email = `e2e-${randomUUID()}@acadaim.dev`;

    await page.goto('/signup');
    await page.getByLabel('Full name').fill('E2E Test Student');
    await page.getByLabel('Email').fill(email);
    await page.getByText('Choose an account type').click();
    await page.getByText('Student', { exact: true }).click();
    await page.getByLabel('Password', { exact: true }).fill('correct horse battery staple');
    await page.getByLabel('Confirm password').fill('correct horse battery staple');
    await page.getByRole('button', { name: 'Create account' }).click();

    await expect(page).toHaveURL('/student', { timeout: 15_000 });
    await expect(page.getByText(`Signed in as ${email}`)).toBeVisible();

    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page).toHaveURL('/', { timeout: 15_000 });

    await page.goto('/student');
    await expect(page).toHaveURL('/login?callbackUrl=%2Fstudent');
  });
});
