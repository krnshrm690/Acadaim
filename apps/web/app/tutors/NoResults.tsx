'use client';

import { DsButton, DsEmptyState, DsIcon } from '@acadaim/design-system';

export function NoResults({ onReset }: { onReset: () => void }) {
  return (
    <div style={{ padding: '48px 0' }}>
      <DsEmptyState
        icon={<DsIcon name="search-x" size={28} />}
        title="No tutors match your filters"
        description="Try widening your price range, clearing a subject or language filter, or resetting everything to start fresh."
        action={
          <DsButton variant="primary" size="md" onClick={onReset}>
            Reset filters
          </DsButton>
        }
      />
    </div>
  );
}
