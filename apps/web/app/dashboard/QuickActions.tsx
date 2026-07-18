'use client';

import { memo } from 'react';
import { QuickActionsGrid, type QuickActionItem } from '@/components/dashboard/QuickActionsGrid';

const ACTIONS: QuickActionItem[] = [
  { href: '/tutors', label: 'Browse tutors', icon: 'search' },
  { href: '/book', label: 'Book a lesson', icon: 'calendar-plus' },
  { href: '/dashboard/bookings', label: 'View bookings', icon: 'calendar-check' },
  { href: '/dashboard/profile', label: 'Edit profile', icon: 'user' },
];

function QuickActionsImpl() {
  return <QuickActionsGrid actions={ACTIONS} />;
}

export const QuickActions = memo(QuickActionsImpl);
