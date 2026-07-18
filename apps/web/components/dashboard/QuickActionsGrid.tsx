'use client';

import Link from 'next/link';
import { type CSSProperties } from 'react';
import { DsIcon, DsQuickAction } from '@acadaim/design-system';

export interface QuickActionItem {
  href: string;
  label: string;
  icon: string;
}

/**
 * Sprint 1.7 — extracted from the Student dashboard's QuickActions.tsx
 * (Sprint 1.6) so the Tutor dashboard can reuse the same grid of link tiles
 * with its own set of actions.
 */
export function QuickActionsGrid({ actions }: { actions: QuickActionItem[] }) {
  return (
    <section aria-labelledby="quick-actions-heading">
      <h2
        id="quick-actions-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Quick actions
      </h2>
      <div
        className="grid-auto"
        style={
          { '--grid-cols': 4, '--grid-cols-tablet': 2, '--grid-cols-mobile': 2 } as CSSProperties
        }
      >
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            style={{ textDecoration: 'none', display: 'flex' }}
          >
            <DsQuickAction icon={<DsIcon name={action.icon} size={20} />} label={action.label} />
          </Link>
        ))}
      </div>
    </section>
  );
}
