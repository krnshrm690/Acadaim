import { describe, expect, it } from 'vitest';
import { formatCurrency, formatSlotDate, formatSlotTime } from './format';

describe('formatSlotDate', () => {
  it('formats an ISO date as a long weekday/month/day/year string', () => {
    expect(formatSlotDate('2026-07-25')).toBe('Saturday, July 25, 2026');
  });
});

describe('formatSlotTime', () => {
  it('formats a morning 24h time as 12h AM', () => {
    expect(formatSlotTime('09:00')).toBe('9:00 AM');
  });

  it('formats an afternoon 24h time as 12h PM', () => {
    expect(formatSlotTime('14:00')).toBe('2:00 PM');
  });

  it('formats midnight as 12:00 AM', () => {
    expect(formatSlotTime('00:00')).toBe('12:00 AM');
  });

  it('formats noon as 12:00 PM', () => {
    expect(formatSlotTime('12:00')).toBe('12:00 PM');
  });
});

describe('formatCurrency', () => {
  it('formats a whole number with two decimal places and a dollar sign', () => {
    expect(formatCurrency(30)).toBe('$30.00');
  });

  it('formats a fractional amount', () => {
    expect(formatCurrency(31.5)).toBe('$31.50');
  });
});
