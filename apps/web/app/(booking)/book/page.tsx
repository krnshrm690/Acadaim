import type { Metadata } from 'next';
import { BookingFormClient } from './BookingFormClient';

export const metadata: Metadata = {
  title: 'Book a Lesson',
  description: 'Book a trial or regular lesson with your chosen tutor on Acadaim.',
};

export default function BookTutorPage({ searchParams }: { searchParams: { tutorId?: string } }) {
  return <BookingFormClient initialTutorId={searchParams.tutorId} />;
}
