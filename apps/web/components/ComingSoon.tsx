'use client';

import { DsEmptyState, DsIcon } from '@acadaim/design-system';

export function ComingSoon({
  title,
  description,
  epic,
}: {
  title: string;
  description: string;
  epic: string;
}) {
  return (
    <div style={{ display: 'flex', minHeight: '60vh', alignItems: 'center', justifyContent: 'center' }}>
      <DsEmptyState
        icon={<DsIcon name="construction" size={24} />}
        title={title}
        description={`${description} — ${epic}.`}
      />
    </div>
  );
}
