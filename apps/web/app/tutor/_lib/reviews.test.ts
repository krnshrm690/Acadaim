import { describe, expect, it } from 'vitest';
import { getAverageRating, getRatingBreakdown, getReviews } from './reviews';

describe('getReviews', () => {
  it('returns a non-empty list ordered most-recent first', () => {
    const reviews = getReviews();
    expect(reviews.length).toBeGreaterThan(0);
    for (let i = 1; i < reviews.length; i += 1) {
      expect(reviews[i - 1]!.date.localeCompare(reviews[i]!.date)).toBeGreaterThanOrEqual(0);
    }
  });

  it('every review has a valid rating, student, and comment', () => {
    for (const review of getReviews()) {
      expect(review.rating).toBeGreaterThanOrEqual(1);
      expect(review.rating).toBeLessThanOrEqual(5);
      expect(review.studentName.length).toBeGreaterThan(0);
      expect(review.comment.length).toBeGreaterThan(0);
    }
  });

  it('is deterministic across calls', () => {
    expect(getReviews()).toEqual(getReviews());
  });
});

describe('getAverageRating', () => {
  it('computes the mean rating, rounded to one decimal', () => {
    const reviews = getReviews();
    const expected =
      Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10;
    expect(getAverageRating(reviews)).toBe(expected);
  });

  it('returns 0 for an empty list', () => {
    expect(getAverageRating([])).toBe(0);
  });
});

describe('getRatingBreakdown', () => {
  it('covers every star rating from 5 down to 1 and sums to the review count', () => {
    const reviews = getReviews();
    const breakdown = getRatingBreakdown(reviews);
    expect(breakdown.map((b) => b.stars)).toEqual([5, 4, 3, 2, 1]);
    expect(breakdown.reduce((sum, b) => sum + b.count, 0)).toBe(reviews.length);
  });
});
