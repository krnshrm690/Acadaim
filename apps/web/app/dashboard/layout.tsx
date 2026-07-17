import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { DashboardShell } from './DashboardShell';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your Acadaim student dashboard — bookings, favourite tutors, and profile.',
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <DashboardShell>{children}</DashboardShell>;
}
