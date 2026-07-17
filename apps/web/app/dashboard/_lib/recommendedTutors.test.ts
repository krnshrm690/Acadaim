import { describe, expect, it } from 'vitest';
import { getRecommendedTutors } from './recommendedTutors';

describe('getRecommendedTutors', () => {
  it('returns the requested count', () => {
    expect(getRecommendedTutors([], 4)).toHaveLength(4);
  });

  it('excludes the given ids', () => {
    const recommended = getRecommendedTutors(['tutor-1', 'tutor-2'], 10);
    expect(recommended.some((t) => t.id === 'tutor-1' || t.id === 'tutor-2')).toBe(false);
  });

  it('sorts by rating descending', () => {
    const recommended = getRecommendedTutors([], 10);
    for (let i = 1; i < recommended.length; i += 1) {
      expect(recommended[i - 1]!.rating).toBeGreaterThanOrEqual(recommended[i]!.rating);
    }
  });

  it('is deterministic across calls', () => {
    expect(getRecommendedTutors([], 4)).toEqual(getRecommendedTutors([], 4));
  });
});
