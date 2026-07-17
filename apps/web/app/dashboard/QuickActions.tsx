'use client';

import Link from 'next/link';
import { memo, type CSSProperties } from 'react';
import { DsIcon, DsQuickAction } from '@acadaim/design-system';

const ACTIONS = [
  { href: '/tutors', label: 'Browse tutors', icon: 'search' },
  { href: '/book', label: 'Book a lesson', icon: 'calendar-plus' },
  { href: '/dashboard/bookings', label: 'View bookings', icon: 'calendar-check' },
  { href: '/dashboard/profile', label: 'Edit profile', icon: 'user' },
] as const;

function QuickActionsImpl() {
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
        {ACTIONS.map((action) => (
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

export const QuickActions = memo(QuickActionsImpl);
