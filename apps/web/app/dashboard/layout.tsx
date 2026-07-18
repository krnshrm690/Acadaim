import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { StudentDashboardShell } from './StudentDashboardShell';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your Acadaim student dashboard — bookings, favourite tutors, and profile.',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <StudentDashboardShell>{children}</StudentDashboardShell>;
}
