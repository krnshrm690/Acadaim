'use client';

import { useRouter } from 'next/navigation';
import { useMemo, type ReactNode } from 'react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { getNotifications } from './_lib/notifications';
import { buildTutorSearchGroups } from './_lib/search';
import { TUTOR_NAV_ITEMS } from './navItems';

export function TutorDashboardShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchGroups = useMemo(() => buildTutorSearchGroups(router), [router]);
  const notifications = useMemo(() => getNotifications(), []);

  return (
    <DashboardShell
      navItems={TUTOR_NAV_ITEMS}
      homeHref="/tutor"
      searchGroups={searchGroups}
      searchPlaceholder="Search students, lessons, reviews…"
      notifications={notifications}
    >
      {children}
    </DashboardShell>
  );
}
