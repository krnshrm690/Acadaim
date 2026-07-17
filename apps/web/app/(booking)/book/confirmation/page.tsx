import type { Metadata } from 'next';
import { BookingConfirmationClient } from './BookingConfirmationClient';

export const metadata: Metadata = {
  title: 'Booking Confirmed',
  description: 'Your lesson booking has been confirmed.',
};

export default function BookingConfirmationPage() {
  return <BookingConfirmationClient />;
}
