import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { TutorDashboardShell } from './TutorDashboardShell';

export const metadata: Metadata = {
  title: 'Tutor Dashboard',
  description: 'Your Acadaim tutor dashboard — schedule, students, earnings, and profile.',
};

export default function TutorLayout({ children }: { children: ReactNode }) {
  return <TutorDashboardShell>{children}</TutorDashboardShell>;
}
