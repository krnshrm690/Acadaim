import { describe, expect, it } from 'vitest';
import { formatCurrency, fromMinorUnits, toMinorUnits } from './currency';

describe('currency', () => {
  it('formats minor units as a currency string', () => {
    expect(formatCurrency(129900, 'USD')).toBe('$1,299.00');
  });

  it('round-trips minor units', () => {
    expect(fromMinorUnits(toMinorUnits(19.99))).toBeCloseTo(19.99);
  });
});
