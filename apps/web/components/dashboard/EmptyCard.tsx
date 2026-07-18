'use client';

import type { ReactNode } from 'react';
import { DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';

/**
 * Sprint 1.7 — extracted `<DsCard><DsEmptyState /></DsCard>` wrapper, repeated
 * across every empty state in the Student dashboard (Sprint 1.6) and now
 * reused by the Tutor dashboard too, instead of each section re-writing it.
 */
export function EmptyCard({
  icon,
  title,
  description,
  action,
}: {
  icon: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <DsCard>
      <DsEmptyState
        icon={<DsIcon name={icon} size={24} />}
        title={title}
        description={description}
        action={action}
      />
    </DsCard>
  );
}
