import { describe, expect, it } from 'vitest';
import { getQuickStats } from './stats';

describe('getQuickStats', () => {
  it('returns non-negative counts and a response rate between 90 and 99', () => {
    const stats = getQuickStats();
    expect(stats.upcomingLessons).toBeGreaterThanOrEqual(0);
    expect(stats.totalStudents).toBeGreaterThan(0);
    expect(stats.completedLessons).toBeGreaterThanOrEqual(0);
    expect(stats.monthlyEarnings).toBeGreaterThanOrEqual(0);
    expect(stats.averageRating).toBeGreaterThanOrEqual(1);
    expect(stats.averageRating).toBeLessThanOrEqual(5);
    expect(stats.responseRate).toBeGreaterThanOrEqual(90);
    expect(stats.responseRate).toBeLessThanOrEqual(99);
  });

  it('is deterministic across calls', () => {
    expect(getQuickStats()).toEqual(getQuickStats());
  });
});
