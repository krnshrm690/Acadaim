'use client';

import type { CSSProperties, ReactNode } from 'react';
import { DsIcon, DsStatCard } from '@acadaim/design-system';

export interface StatItem {
  value: string | number;
  label: string;
  icon: string;
}

/**
 * Sprint 1.7 — extracted from the Student dashboard's QuickStats.tsx
 * (Sprint 1.6) so the Tutor dashboard's (larger) stat grid can reuse the
 * same layout instead of redefining it.
 */
export function StatCardGrid({
  stats,
  columns = 4,
  tabletColumns = 2,
  mobileColumns = 2,
}: {
  stats: StatItem[];
  columns?: number;
  tabletColumns?: number;
  mobileColumns?: number;
}): ReactNode {
  return (
    <div
      className="grid-auto"
      style={
        {
          '--grid-cols': columns,
          '--grid-cols-tablet': tabletColumns,
          '--grid-cols-mobile': mobileColumns,
        } as CSSProperties
      }
    >
      {stats.map((stat) => (
        <DsStatCard
          key={stat.label}
          value={stat.value}
          label={stat.label}
          icon={<DsIcon name={stat.icon} size={20} />}
        />
      ))}
    </div>
  );
}
