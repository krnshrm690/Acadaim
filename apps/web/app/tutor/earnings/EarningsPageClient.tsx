'use client';

import { useMemo, type CSSProperties } from 'react';
import { DsBadge, DsButton, DsCard, DsChart, DsIcon, type BadgeTone } from '@acadaim/design-system';
import { StatCardGrid } from '@/components/dashboard/StatCardGrid';
import { formatCurrency, formatSlotDate } from '../../(booking)/book/_lib/format';
import { getEarningsChart, getEarningsSummary, getRecentPayouts } from '../_lib/earnings';

const PAYOUT_STATUS_TONE: Record<'paid' | 'pending', BadgeTone> = {
  paid: 'success',
  pending: 'accent',
};

export function EarningsPageClient() {
  const summary = useMemo(() => getEarningsSummary(), []);
  const chart = useMemo(() => getEarningsChart(), []);
  const payouts = useMemo(() => getRecentPayouts(), []);

  const chartData = useMemo(
    () => chart.map((point) => ({ label: point.month, amount: point.amount })),
    [chart],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Earnings
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          A mock summary of what you&apos;ve earned teaching on Acadaim.
        </p>
      </div>

      <StatCardGrid
        stats={[
          { value: formatCurrency(summary.thisMonth), label: 'This month', icon: 'wallet' },
          { value: formatCurrency(summary.lastMonth), label: 'Last month', icon: 'calendar' },
          { value: formatCurrency(summary.lifetime), label: 'Lifetime', icon: 'trending-up' },
          { value: formatCurrency(summary.pendingPayouts), label: 'Pending payouts', icon: 'clock' },
        ]}
      />

      <section aria-labelledby="earnings-chart-heading">
        <h2
          id="earnings-chart-heading"
          style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
        >
          Monthly earnings
        </h2>
        <DsCard>
          <DsChart
            type="area"
            data={chartData}
            series={['amount']}
            height={280}
            ariaLabel="Monthly earnings over the last 12 months"
          />
        </DsCard>
      </section>

      <section aria-labelledby="recent-payouts-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <h2
            id="recent-payouts-heading"
            style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
          >
            Recent payouts
          </h2>
          <DsButton variant="outline" size="sm" disabled icon={<DsIcon name="download" size={16} />}>
            Download statement
          </DsButton>
        </div>

        <DsCard>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <caption className="sr-only-label">Recent payouts</caption>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-default)' }}>
                  <th scope="col" style={headerCellStyle}>
                    Date
                  </th>
                  <th scope="col" style={headerCellStyle}>
                    Amount
                  </th>
                  <th scope="col" style={headerCellStyle}>
                    Method
                  </th>
                  <th scope="col" style={headerCellStyle}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((payout) => (
                  <tr key={payout.id} style={{ borderBottom: '1px solid var(--border-default)' }}>
                    <td style={cellStyle}>{formatSlotDate(payout.date)}</td>
                    <td style={cellStyle}>{formatCurrency(payout.amount)}</td>
                    <td style={cellStyle}>{payout.method}</td>
                    <td style={cellStyle}>
                      <DsBadge tone={PAYOUT_STATUS_TONE[payout.status]}>
                        {payout.status === 'paid' ? 'Paid' : 'Pending'}
                      </DsBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DsCard>
      </section>
    </div>
  );
}

const headerCellStyle: CSSProperties = {
  textAlign: 'left',
  padding: '12px 8px',
  font: 'var(--text-caption)',
  color: 'var(--text-secondary)',
};

const cellStyle: CSSProperties = {
  textAlign: 'left',
  padding: '12px 8px',
  font: 'var(--text-body-sm)',
  color: 'var(--text-primary)',
};
