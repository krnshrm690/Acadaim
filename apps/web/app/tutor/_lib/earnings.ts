import { pick, seededRandom } from '../../tutors/data';

/** Sprint 1.7 — mock earnings for the Tutor Dashboard. No payments/Stripe. */

export interface EarningsSummary {
  thisMonth: number;
  lastMonth: number;
  lifetime: number;
  pendingPayouts: number;
}

export interface EarningsChartPoint {
  month: string;
  amount: number;
}

export type PayoutStatus = 'paid' | 'pending';

export interface PayoutRecord {
  id: string;
  date: string;
  amount: number;
  status: PayoutStatus;
  method: string;
}

const SEED = 77_620_318;
const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const PAYOUT_METHODS = ['Bank transfer', 'PayPal'];

function buildChart(): EarningsChartPoint[] {
  const rand = seededRandom(SEED);
  const now = new Date();
  const points: EarningsChartPoint[] = [];

  for (let i = 11; i >= 0; i -= 1) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    points.push({
      month: MONTH_LABELS[date.getUTCMonth()] as string,
      amount: 400 + Math.floor(rand() * 1400),
    });
  }

  return points;
}

function isoDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function buildPayouts(): PayoutRecord[] {
  const rand = seededRandom(SEED + 1);
  const offsets = [-3, -10, -17, -24, -31, -45];

  return offsets.map((offset, index) => ({
    id: `payout-${index + 1}`,
    date: isoDateOffset(offset),
    amount: 120 + Math.floor(rand() * 380),
    status: index === 0 ? 'pending' : 'paid',
    method: pick(rand, PAYOUT_METHODS),
  }));
}

export const EARNINGS_CHART: EarningsChartPoint[] = buildChart();
export const RECENT_PAYOUTS: PayoutRecord[] = buildPayouts();

export function getEarningsChart(): EarningsChartPoint[] {
  return EARNINGS_CHART;
}

export function getRecentPayouts(): PayoutRecord[] {
  return RECENT_PAYOUTS;
}

export function getEarningsSummary(): EarningsSummary {
  const chart = EARNINGS_CHART;
  const thisMonth = chart[chart.length - 1]?.amount ?? 0;
  const lastMonth = chart[chart.length - 2]?.amount ?? 0;
  const lifetime = chart.reduce((sum, point) => sum + point.amount, 0) * 3;
  const pendingPayouts = RECENT_PAYOUTS.filter((payout) => payout.status === 'pending').reduce(
    (sum, payout) => sum + payout.amount,
    0,
  );

  return { thisMonth, lastMonth, lifetime, pendingPayouts };
}
