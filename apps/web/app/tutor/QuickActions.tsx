'use client';

import { memo } from 'react';
import { QuickActionsGrid, type QuickActionItem } from '@/components/dashboard/QuickActionsGrid';

const ACTIONS: QuickActionItem[] = [
  { href: '/tutor/schedule', label: 'View schedule', icon: 'calendar-check' },
  { href: '/tutor/students', label: 'Manage students', icon: 'users' },
  { href: '/tutor/profile', label: 'Edit profile', icon: 'user' },
  { href: '/tutor/earnings', label: 'View earnings', icon: 'wallet' },
];

function QuickActionsImpl() {
  return <QuickActionsGrid actions={ACTIONS} />;
}

export const QuickActions = memo(QuickActionsImpl);
