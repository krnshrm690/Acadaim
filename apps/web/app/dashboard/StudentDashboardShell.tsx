'use client';

import { useRouter } from 'next/navigation';
import { useMemo, type ReactNode } from 'react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { buildStudentSearchGroups } from './_lib/search';
import { getNotifications } from './_lib/notifications';
import { DASHBOARD_NAV_ITEMS } from './navItems';

export function StudentDashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchGroups = useMemo(() => buildStudentSearchGroups(router), [router]);
  const notifications = useMemo(() => getNotifications(), []);

  return (
    <DashboardShell
      navItems={DASHBOARD_NAV_ITEMS}
      homeHref="/dashboard"
      searchGroups={searchGroups}
      searchPlaceholder="Search bookings, tutors, notifications…"
      notifications={notifications}
    >
      {children}
    </DashboardShell>
  );
}
