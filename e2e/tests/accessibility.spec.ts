import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * Accessibility smoke tests — Engineering Standards §9 (axe + Playwright,
 * WCAG 2.1 AA gates). Tagged @a11y so CI can run this subset on its own.
 */
test.describe('accessibility @a11y', () => {
  test('homepage has no automatically-detectable WCAG 2.1 A/AA violations', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  test('design-system showcase has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    await page.goto('/ds-check', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  // /signup is deliberately not checked here: its account-type field uses
  // DsSelect, a vendored bundle component whose trigger is a plain <button>
  // with no aria-expanded/aria-haspopup and whose options are unlabelled
  // <div>s (packages/design-system/vendor/ds-bundle.js, Select.jsx) — a real,
  // pre-existing defect that touching the vendor bundle would be required to
  // fix, which is out of scope both for Sprint 1.1 (where this was found)
  // and Sprint 1.2. It's exactly why the new homepage hero's subject/country
  // selectors (Hero.tsx) use plain native <select> instead of DsSelect.
  // DsInput, used everywhere below, forwards an explicit aria-label.
  test('login page has no automatically-detectable WCAG 2.1 A/AA violations', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  test('forgot-password page has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    await page.goto('/forgot-password', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  // Sprint 1.3 — every filter control on /tutors is a native <select>,
  // <input type="radio">, or <input type="checkbox"> (see FilterControls.tsx)
  // specifically to avoid the DsSelect/DsCheckbox/DsSwitch keyboard gaps
  // documented above, so unlike /signup this page should be fully clean.
  test('tutor discovery page has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    await page.goto('/tutors', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  // Sprint 1.4 — the profile page's Availability grid is a real semantic
  // <table> (not DsSelect/DsCheckbox) and every icon-only control carries an
  // explicit aria-label, for the same reason as /tutors above.
  test('tutor profile page has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    await page.goto('/tutors/tutor-1', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  // Sprint 1.5 — the booking form's lesson-type/duration/frequency pickers
  // are native <input type="radio">, the calendar day/time pickers are plain
  // <button>s with aria-pressed, and the subject/timezone pickers are native
  // <select>s — same rationale as /tutors and the profile page above.
  test('booking form has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    await page.goto('/book?tutorId=tutor-1', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  test('booking review page has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.goto('/book?tutorId=tutor-1', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book?tutorId=tutor-1', { waitUntil: 'networkidle' });
    await page.locator('.availability-date-button').first().click();
    await page.locator('.availability-time-button').first().click();
    await page.locator('#booking-start-date').fill('2026-08-01');
    await page.locator('input[aria-label="Preferred language"]').fill('English');
    await page.locator('input[aria-label="Learning goals"]').fill('Pass my exam next term.');
    await page.getByRole('button', { name: 'Continue to Review' }).click();
    await page.waitForURL('**/book/review');

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });

  test('booking confirmation page has no automatically-detectable WCAG 2.1 A/AA violations', async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.goto('/book?tutorId=tutor-1', { waitUntil: 'networkidle' });
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/book?tutorId=tutor-1', { waitUntil: 'networkidle' });
    await page.locator('.availability-date-button').first().click();
    await page.locator('.availability-time-button').first().click();
    await page.locator('#booking-start-date').fill('2026-08-01');
    await page.locator('input[aria-label="Preferred language"]').fill('English');
    await page.locator('input[aria-label="Learning goals"]').fill('Pass my exam next term.');
    await page.getByRole('button', { name: 'Continue to Review' }).click();
    await page.waitForURL('**/book/review');
    await page.getByRole('button', { name: 'Confirm Booking' }).click();
    await page.waitForURL('**/book/confirmation');

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations, formatViolations(results.violations)).toEqual([]);
  });
});

function formatViolations(
  violations: Array<{ id: string; help: string; nodes: Array<{ target: unknown }> }>,
): string {
  if (violations.length === 0) return '';
  return violations
    .map(
      (v) =>
        `${v.id}: ${v.help} (${v.nodes.length} node(s): ${JSON.stringify(v.nodes.map((n) => n.target))})`,
    )
    .join('\n');
}
