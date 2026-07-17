import { readConfirmedBooking } from '../../(booking)/book/_lib/bookingStorage';
import type { ConfirmedBooking, LessonType } from '../../(booking)/book/_lib/bookingSchema';
import { pick, seededRandom, TUTORS } from '../../tutors/data';

/**
 * Sprint 1.6 — dashboard bookings. A seeded mock history (so Upcoming/
 * Completed/Cancelled always has realistic content to show) plus, when one
 * exists, the real booking a student just confirmed in Sprint 1.5 —
 * surfaced at the top of Upcoming so the two features feel connected.
 */

export type BookingStatus = 'upcoming' | 'completed' | 'cancelled';

export interface DashboardBooking {
  id: string;
  tutorId: string;
  tutorName: string;
  subject: string;
  date: string;
  time: string;
  timezone: string;
  lessonType: LessonType;
  durationMinutes: 30 | 60 | 90;
  status: BookingStatus;
}

const MOCK_SEED = 20_260_717;
const TIMES = ['09:00', '11:00', '14:00', '16:00', '19:00'];
const DURATIONS = [30, 60, 90] as const;

function isoDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function buildBooking(
  rand: () => number,
  index: number,
  status: BookingStatus,
  dayOffset: number,
): DashboardBooking {
  const tutor = pick(rand, TUTORS);
  const subject = pick(rand, tutor.subjects);
  return {
    id: `mock-booking-${index}`,
    tutorId: tutor.id,
    tutorName: tutor.name,
    subject,
    date: isoDateOffset(dayOffset),
    time: pick(rand, TIMES),
    timezone: 'UTC',
    lessonType: rand() > 0.7 ? 'trial' : 'regular',
    durationMinutes: pick(rand, DURATIONS),
    status,
  };
}

function buildMockBookings(): DashboardBooking[] {
  const rand = seededRandom(MOCK_SEED);
  const bookings: DashboardBooking[] = [];

  [2, 5, 9, 14].forEach((offset, i) => {
    bookings.push(buildBooking(rand, i + 1, 'upcoming', offset));
  });

  [-4, -10, -21, -35].forEach((offset, i) => {
    bookings.push(buildBooking(rand, i + 5, 'completed', offset));
  });

  [-7, 12].forEach((offset, i) => {
    bookings.push(buildBooking(rand, i + 9, 'cancelled', offset));
  });

  return bookings;
}

function confirmedToDashboardBooking(confirmed: ConfirmedBooking): DashboardBooking {
  const tutor = TUTORS.find((candidate) => candidate.id === confirmed.tutorId);
  return {
    id: confirmed.bookingId,
    tutorId: confirmed.tutorId,
    tutorName: tutor?.name ?? confirmed.tutorId,
    subject: confirmed.subject,
    date: confirmed.selectedDate,
    time: confirmed.selectedTime,
    timezone: confirmed.timezone,
    lessonType: confirmed.lessonType,
    durationMinutes: confirmed.durationMinutes,
    status: 'upcoming',
  };
}

export function getDashboardBookings(): DashboardBooking[] {
  const mock = buildMockBookings();
  const confirmed = readConfirmedBooking();
  if (!confirmed) return mock;

  const real = confirmedToDashboardBooking(confirmed);
  return [real, ...mock.filter((booking) => booking.id !== real.id)];
}
