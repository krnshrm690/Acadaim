import type { Metadata } from 'next';
import { BookingsPageClient } from './BookingsPageClient';

export const metadata: Metadata = {
  title: 'My Bookings',
  description: 'Your upcoming, completed, and cancelled lessons on Acadaim.',
};

export default function DashboardBookingsPage() {
  return <BookingsPageClient />;
}
