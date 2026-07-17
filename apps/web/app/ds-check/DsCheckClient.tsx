'use client';

import { DsButton, DsCard, DsChart, DsEmptyState, DsIcon, useTheme } from '@acadaim/design-system';

const sampleSeries = [
  { label: 'Mon', value: 12 },
  { label: 'Tue', value: 18 },
  { label: 'Wed', value: 14 },
  { label: 'Thu', value: 22 },
  { label: 'Fri', value: 19 },
];

export function DsCheckClient() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="wrap" style={{ paddingTop: 'var(--space-10)', paddingBottom: 'var(--space-10)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ font: 'var(--text-h1)' }}>Design-system smoke check</h1>
        <DsButton variant="outline" onClick={toggleTheme}>
          Theme: {theme}
        </DsButton>
      </div>

      <div style={{ display: 'grid', gap: 'var(--space-6)', marginTop: 'var(--space-8)' }}>
        <DsCard>
          <p style={{ font: 'var(--text-body-md-medium)', marginBottom: 'var(--space-3)' }}>Buttons</p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <DsButton variant="primary">Book Trial</DsButton>
            <DsButton variant="secondary">Explore Subjects</DsButton>
            <DsButton variant="outline">Learn More</DsButton>
            <DsButton variant="ghost">Cancel</DsButton>
            <DsButton variant="accent">Upgrade</DsButton>
          </div>
        </DsCard>

        <DsCard>
          <p style={{ font: 'var(--text-body-md-medium)', marginBottom: 'var(--space-3)' }}>Chart</p>
          <DsChart type="area" data={sampleSeries} series={['value']} ariaLabel="Sample weekly activity" />
        </DsCard>

        <DsCard>
          <p style={{ font: 'var(--text-body-md-medium)', marginBottom: 'var(--space-3)' }}>Empty state</p>
          <DsEmptyState
            icon={<DsIcon name="inbox" size={24} />}
            title="No lessons booked yet"
            description="Book your first free trial lesson to get started."
          />
        </DsCard>
      </div>
    </div>
  );
}
