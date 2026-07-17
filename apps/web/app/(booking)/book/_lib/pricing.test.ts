import { describe, expect, it } from 'vitest';
import { computePriceSummary, SERVICE_FEE_RATE } from './pricing';

describe('computePriceSummary', () => {
  it('computes a pro-rated lesson price for a 30-minute lesson', () => {
    const { lessonPrice } = computePriceSummary(60, 30);
    expect(lessonPrice).toBe(30);
  });

  it('computes the full hourly rate for a 60-minute lesson', () => {
    const { lessonPrice } = computePriceSummary(40, 60);
    expect(lessonPrice).toBe(40);
  });

  it('computes a 1.5x price for a 90-minute lesson', () => {
    const { lessonPrice } = computePriceSummary(20, 90);
    expect(lessonPrice).toBe(30);
  });

  it('applies the service fee rate on top of the lesson price', () => {
    const { lessonPrice, serviceFee } = computePriceSummary(100, 60);
    expect(serviceFee).toBeCloseTo(lessonPrice * SERVICE_FEE_RATE, 5);
  });

  it('totals lesson price plus service fee', () => {
    const { lessonPrice, serviceFee, total } = computePriceSummary(33, 45);
    expect(total).toBeCloseTo(lessonPrice + serviceFee, 5);
  });

  it('rounds to the nearest cent', () => {
    const { lessonPrice, serviceFee, total } = computePriceSummary(29, 30);
    for (const value of [lessonPrice, serviceFee, total]) {
      expect(Math.round(value * 100)).toBeCloseTo(value * 100, 5);
    }
  });
});
