import { describe, expect, it } from 'vitest';
import { BookingFormSchema } from './bookingSchema';

const VALID: Record<string, unknown> = {
  tutorId: 'tutor-1',
  subject: 'Mathematics',
  lessonType: 'trial',
  durationMinutes: 30,
  timezone: 'UTC',
  preferredLanguage: 'English',
  learningGoals: 'Get ready for my exam.',
  notes: '',
  weeklyFrequency: 'once',
  preferredStartDate: '2026-08-01',
  selectedDate: '2026-07-25',
  selectedTime: '09:00',
};

describe('BookingFormSchema', () => {
  it('accepts a fully valid booking form', () => {
    expect(BookingFormSchema.safeParse(VALID).success).toBe(true);
  });

  it('rejects a missing subject', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, subject: '' });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid duration', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, durationMinutes: 45 });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid lesson type', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, lessonType: 'premium' });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid weekly frequency', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, weeklyFrequency: 'daily' });
    expect(result.success).toBe(false);
  });

  it('rejects empty learning goals', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, learningGoals: '  ' });
    expect(result.success).toBe(false);
  });

  it('rejects learning goals over 300 characters', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, learningGoals: 'a'.repeat(301) });
    expect(result.success).toBe(false);
  });

  it('allows empty notes (optional free text)', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, notes: '' });
    expect(result.success).toBe(true);
  });

  it('rejects notes over 500 characters', () => {
    const result = BookingFormSchema.safeParse({ ...VALID, notes: 'a'.repeat(501) });
    expect(result.success).toBe(false);
  });

  it('rejects a missing selected date or time', () => {
    expect(BookingFormSchema.safeParse({ ...VALID, selectedDate: '' }).success).toBe(false);
    expect(BookingFormSchema.safeParse({ ...VALID, selectedTime: '' }).success).toBe(false);
  });
});
