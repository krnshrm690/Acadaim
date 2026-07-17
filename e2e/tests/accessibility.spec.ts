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

    expect(
      results.violations,
      formatViolations(results.violations),
    ).toEqual([]);
  });

  test('design-system showcase has no automatically-detectable WCAG 2.1 A/AA violations', async ({ page }) => {
    await page.goto('/ds-check', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(
      results.violations,
      formatViolations(results.violations),
    ).toEqual([]);
  });
});

function formatViolations(violations: Array<{ id: string; help: string; nodes: Array<{ target: unknown }> }>): string {
  if (violations.length === 0) return '';
  return violations
    .map((v) => `${v.id}: ${v.help} (${v.nodes.length} node(s): ${JSON.stringify(v.nodes.map((n) => n.target))})`)
    .join('\n');
}
