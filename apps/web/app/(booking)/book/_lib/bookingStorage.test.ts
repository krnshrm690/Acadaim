import { beforeEach, describe, expect, it } from 'vitest';
import type { ConfirmedBooking } from './bookingSchema';
import {
  clearDraft,
  generateBookingId,
  readConfirmedBooking,
  readDraft,
  readValidDraft,
  writeConfirmedBooking,
  writeDraft,
} from './bookingStorage';

const VALID_DRAFT = {
  tutorId: 'tutor-1',
  subject: 'Mathematics',
  lessonType: 'trial' as const,
  durationMinutes: 30 as const,
  timezone: 'UTC',
  preferredLanguage: 'English',
  learningGoals: 'Get ready for my exam.',
  notes: '',
  weeklyFrequency: 'once' as const,
  preferredStartDate: '2026-08-01',
  selectedDate: '2026-07-25',
  selectedTime: '09:00',
};

beforeEach(() => {
  window.localStorage.clear();
});

describe('booking draft storage', () => {
  it('returns null when nothing has been saved', () => {
    expect(readDraft()).toBeNull();
    expect(readValidDraft()).toBeNull();
  });

  it('round-trips a saved draft', () => {
    writeDraft(VALID_DRAFT);
    expect(readDraft()).toEqual(VALID_DRAFT);
  });

  it('readValidDraft rejects an incomplete draft', () => {
    writeDraft({ tutorId: 'tutor-1', subject: 'Mathematics' });
    expect(readValidDraft()).toBeNull();
  });

  it('readValidDraft accepts a fully valid draft', () => {
    writeDraft(VALID_DRAFT);
    expect(readValidDraft()).toEqual(VALID_DRAFT);
  });

  it('clearDraft removes the saved draft', () => {
    writeDraft(VALID_DRAFT);
    clearDraft();
    expect(readDraft()).toBeNull();
  });
});

describe('confirmed booking storage', () => {
  it('returns null when nothing has been confirmed', () => {
    expect(readConfirmedBooking()).toBeNull();
  });

  it('round-trips a confirmed booking', () => {
    const confirmed: ConfirmedBooking = {
      ...VALID_DRAFT,
      bookingId: 'BK-TEST1234',
      createdAt: new Date().toISOString(),
    };
    writeConfirmedBooking(confirmed);
    expect(readConfirmedBooking()).toEqual(confirmed);
  });
});

describe('generateBookingId', () => {
  it('is prefixed and reasonably unique across calls', () => {
    const ids = new Set(Array.from({ length: 20 }, () => generateBookingId()));
    for (const id of ids) {
      expect(id).toMatch(/^BK-[A-Z0-9]{8}$/);
    }
    expect(ids.size).toBe(20);
  });
});
