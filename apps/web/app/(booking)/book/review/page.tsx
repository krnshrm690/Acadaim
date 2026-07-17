import type { Metadata } from 'next';
import { BookingReviewClient } from './BookingReviewClient';

export const metadata: Metadata = {
  title: 'Review Your Booking',
  description: 'Review your lesson details and price before confirming your booking.',
};

export default function BookingReviewPage() {
  return <BookingReviewClient />;
}
