import type { Metadata } from 'next';
import { SchedulePageClient } from './SchedulePageClient';

export const metadata: Metadata = {
  title: 'Schedule',
  description: 'Your weekly calendar and upcoming lessons on Acadaim.',
};

export default function TutorSchedulePage() {
  return <SchedulePageClient />;
}
