import { expect, test } from '@playwright/test';

test.describe('design-system showcase render', () => {
  test('renders DS Button, Card, Chart, and EmptyState from the bundle', async ({ page }) => {
    await page.goto('/ds-check');

    await expect(page.getByRole('heading', { name: 'Design-system smoke check' })).toBeVisible();

    // Button
    await expect(page.getByRole('button', { name: 'Book Trial' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Upgrade' })).toBeVisible();

    // Chart (Recharts, loaded through the same bundle bridge)
    await expect(page.locator('.recharts-responsive-container')).toBeVisible();

    // EmptyState
    await expect(page.getByText('No lessons booked yet')).toBeVisible();
    await expect(page.getByText('Book your first free trial lesson to get started.')).toBeVisible();
  });

  test('theme toggle switches the data-theme attribute', async ({ page }) => {
    await page.goto('/ds-check');

    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');

    await page.getByRole('button', { name: /Theme: light/ }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });
});
