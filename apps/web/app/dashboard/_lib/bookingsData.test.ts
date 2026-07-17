import { beforeEach, describe, expect, it } from 'vitest';
import { writeConfirmedBooking } from '../../(booking)/book/_lib/bookingStorage';
import type { ConfirmedBooking } from '../../(booking)/book/_lib/bookingSchema';
import { getDashboardBookings } from './bookingsData';

beforeEach(() => {
  window.localStorage.clear();
});

describe('getDashboardBookings', () => {
  it('returns a non-empty seeded mock history when there is no real booking', () => {
    const bookings = getDashboardBookings();
    expect(bookings.length).toBeGreaterThan(0);
    expect(bookings.some((b) => b.status === 'upcoming')).toBe(true);
    expect(bookings.some((b) => b.status === 'completed')).toBe(true);
    expect(bookings.some((b) => b.status === 'cancelled')).toBe(true);
  });

  it('every booking has a resolvable tutor name, subject, date, and time', () => {
    for (const booking of getDashboardBookings()) {
      expect(booking.tutorName.length).toBeGreaterThan(0);
      expect(booking.subject.length).toBeGreaterThan(0);
      expect(booking.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(booking.time).toMatch(/^\d{2}:\d{2}$/);
    }
  });

  it('is deterministic across calls', () => {
    const first = getDashboardBookings();
    const second = getDashboardBookings();
    expect(second).toEqual(first);
  });

  it('surfaces a real confirmed booking at the top, tagged as upcoming', () => {
    const confirmed: ConfirmedBooking = {
      tutorId: 'tutor-1',
      subject: 'Mathematics',
      lessonType: 'trial',
      durationMinutes: 30,
      timezone: 'UTC',
      preferredLanguage: 'English',
      learningGoals: 'Pass my exam.',
      notes: '',
      weeklyFrequency: 'once',
      preferredStartDate: '2026-08-01',
      selectedDate: '2026-07-25',
      selectedTime: '09:00',
      bookingId: 'BK-REALTEST1',
      createdAt: new Date().toISOString(),
    };
    writeConfirmedBooking(confirmed);

    const bookings = getDashboardBookings();
    expect(bookings[0]?.id).toBe('BK-REALTEST1');
    expect(bookings[0]?.status).toBe('upcoming');
    expect(bookings[0]?.tutorName).toBe('Elena Petrova');
  });
});
