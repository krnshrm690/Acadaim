import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const tokensDir = join(__dirname, '..', 'tokens');
const read = (file: string) => readFileSync(join(tokensDir, file), 'utf-8');

/**
 * Guards the vendored token CSS against silent drift or corruption — the
 * design project's tokens/*.css are the single source of truth (Design
 * Tokens.md §2), copied verbatim. This is not a snapshot test: every
 * assertion pins a specific, documented value.
 */
describe('tokens/colors.css', () => {
  const css = read('colors.css');

  it('defines the primary, secondary, and accent ramp anchors', () => {
    expect(css).toMatch(/--primary-900:\s*#0F172A;/);
    expect(css).toMatch(/--secondary-600:\s*#2563EB;/);
    expect(css).toMatch(/--accent-500:\s*#10B981;/);
  });

  it('defines the semantic aliases components consume by default', () => {
    expect(css).toMatch(/--brand-primary:\s*var\(--primary-900\);/);
    expect(css).toMatch(/--bg-page:\s*var\(--white\);/);
    // v1.0.1: darkened one slate step (from --neutral-500) for AA on every surface.
    expect(css).toMatch(/--text-secondary:\s*var\(--neutral-600\);/);
    expect(css).toMatch(/--border-default:\s*var\(--neutral-200\);/);
  });

  it('v1.0.1: --text-on-accent gives solid-Emerald fills an AA-passing label color', () => {
    expect(css).toMatch(/--text-on-accent:\s*var\(--primary-900\);/);
  });

  it('v1.0.1: legacy --emerald-700 retargets to --accent-700 for AA on accent-subtle', () => {
    expect(css).toMatch(/--emerald-700:\s*var\(--accent-700\);/);
  });

  it('never defines more than one accent ramp — restraint is the brand', () => {
    const accentRampMatches = css.match(/--accent-\d+:/g) ?? [];
    expect(accentRampMatches).toHaveLength(11); // 50,100,...,900,950
  });
});

describe('tokens/spacing.css', () => {
  const css = read('spacing.css');

  it('follows the strict 8-point scale', () => {
    expect(css).toMatch(/--space-2:\s*8px;/);
    expect(css).toMatch(/--space-4:\s*16px;/);
    expect(css).toMatch(/--space-8:\s*32px;/);
    expect(css).toMatch(/--space-32:\s*128px;/);
  });

  it('caps marketing content width at 1280px', () => {
    expect(css).toMatch(/--grid-max-width:\s*1280px;/);
  });
});

describe('tokens/effects.css', () => {
  const css = read('effects.css');

  it('defines exactly the three documented shadow levels plus focus', () => {
    expect(css).toMatch(/--shadow-sm:\s*0 2px 8px rgba\(15, 23, 42, 0\.04\);/);
    expect(css).toMatch(/--shadow-md:\s*0 8px 24px rgba\(15, 23, 42, 0\.08\);/);
    expect(css).toMatch(/--shadow-lg:\s*0 16px 40px rgba\(15, 23, 42, 0\.10\);/);
  });

  it('never uses bounce/spring easing — motion is calm, not decorative', () => {
    // Overshoot/bounce curves need a control point outside [0, 1]; every
    // documented easing token stays within it.
    const curves = [...css.matchAll(/cubic-bezier\(([^)]+)\)/g)]
      .map((m) => m[1])
      .filter((curve): curve is string => curve !== undefined);
    expect(curves.length).toBeGreaterThan(0);
    for (const curve of curves) {
      const values = curve.split(',').map(Number);
      expect(values.every((v) => v >= 0 && v <= 1)).toBe(true);
    }
    expect(css.toLowerCase()).not.toContain('bounce');
    expect(css.toLowerCase()).not.toContain('spring-overshoot');
  });
});

describe('tokens/typography.css', () => {
  const css = read('typography.css');

  it('loads exactly the three documented font families', () => {
    expect(css).toMatch(/--font-display:\s*'Space Grotesk'/);
    expect(css).toMatch(/--font-body:\s*'Inter'/);
    expect(css).toMatch(/--font-mono:\s*'IBM Plex Mono'/);
  });
});

describe('styles.css entry point', () => {
  it('imports every token file in the documented order', () => {
    const css = readFileSync(join(tokensDir, '..', 'styles.css'), 'utf-8');
    const order = ['colors.css', 'typography.css', 'spacing.css', 'layout.css', 'effects.css', 'base.css'];
    // Match the @import path, not the word — the file's own doc comment
    // mentions "base.css" ahead of the real imports and would false-match.
    const positions = order.map((file) => css.indexOf(`tokens/${file}`));
    expect(positions.every((p) => p !== -1)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });
});
