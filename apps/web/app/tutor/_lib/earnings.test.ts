import { describe, expect, it } from 'vitest';
import { getEarningsChart, getEarningsSummary, getRecentPayouts } from './earnings';

describe('getEarningsChart', () => {
  it('returns 12 months of non-negative earnings', () => {
    const chart = getEarningsChart();
    expect(chart).toHaveLength(12);
    for (const point of chart) {
      expect(point.month.length).toBeGreaterThan(0);
      expect(point.amount).toBeGreaterThanOrEqual(0);
    }
  });

  it('is deterministic across calls', () => {
    expect(getEarningsChart()).toEqual(getEarningsChart());
  });
});

describe('getRecentPayouts', () => {
  it('returns a non-empty list with exactly one pending payout', () => {
    const payouts = getRecentPayouts();
    expect(payouts.length).toBeGreaterThan(0);
    expect(payouts.filter((p) => p.status === 'pending')).toHaveLength(1);
  });

  it('every payout has a valid date and positive amount', () => {
    for (const payout of getRecentPayouts()) {
      expect(payout.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(payout.amount).toBeGreaterThan(0);
    }
  });
});

describe('getEarningsSummary', () => {
  it('derives thisMonth/lastMonth from the chart and a positive lifetime total', () => {
    const summary = getEarningsSummary();
    const chart = getEarningsChart();
    expect(summary.thisMonth).toBe(chart[chart.length - 1]?.amount);
    expect(summary.lastMonth).toBe(chart[chart.length - 2]?.amount);
    expect(summary.lifetime).toBeGreaterThan(summary.thisMonth);
  });

  it('pendingPayouts equals the sum of pending payout amounts', () => {
    const summary = getEarningsSummary();
    const expected = getRecentPayouts()
      .filter((p) => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);
    expect(summary.pendingPayouts).toBe(expected);
  });
});
