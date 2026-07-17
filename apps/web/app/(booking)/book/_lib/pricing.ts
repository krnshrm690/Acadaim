/** Sprint 1.5 — mock pricing only; no real payment processing. */
export const SERVICE_FEE_RATE = 0.05;

export interface PriceSummary {
  lessonPrice: number;
  serviceFee: number;
  total: number;
}

function roundToCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function computePriceSummary(hourlyRate: number, durationMinutes: number): PriceSummary {
  const lessonPrice = roundToCents((hourlyRate * durationMinutes) / 60);
  const serviceFee = roundToCents(lessonPrice * SERVICE_FEE_RATE);
  const total = roundToCents(lessonPrice + serviceFee);
  return { lessonPrice, serviceFee, total };
}
