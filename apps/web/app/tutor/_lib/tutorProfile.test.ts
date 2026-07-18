import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildDefaultProfile,
  readTutorProfile,
  TutorProfileSchema,
  writeTutorProfile,
} from './tutorProfile';

beforeEach(() => {
  window.localStorage.clear();
});

describe('buildDefaultProfile', () => {
  it('returns a schema-valid starting profile', () => {
    expect(TutorProfileSchema.safeParse(buildDefaultProfile()).success).toBe(true);
  });
});

describe('tutor profile storage', () => {
  it('returns null when nothing has been saved', () => {
    expect(readTutorProfile()).toBeNull();
  });

  it('round-trips a saved profile', () => {
    const profile = { ...buildDefaultProfile(), headline: 'Friendly Maths tutor', hourlyRate: 40 };
    writeTutorProfile(profile);
    expect(readTutorProfile()).toEqual(profile);
  });
});

describe('TutorProfileSchema', () => {
  const VALID = {
    headline: 'Friendly Maths tutor',
    biography: 'I love helping students build confidence.',
    teachingPhilosophy: 'Practice, patience, and clear explanations.',
    subjects: ['Mathematics'],
    languages: ['English'],
    experienceYears: 5,
    education: 'BSc Mathematics',
    certifications: 'Certified Teacher',
    hourlyRate: 30,
    responseTimeHours: 12,
    availabilitySummary: 'Weekday evenings and weekends',
  };

  it('accepts a fully valid profile', () => {
    expect(TutorProfileSchema.safeParse(VALID).success).toBe(true);
  });

  it('rejects an empty headline', () => {
    expect(TutorProfileSchema.safeParse({ ...VALID, headline: '  ' }).success).toBe(false);
  });

  it('rejects an empty subjects list', () => {
    expect(TutorProfileSchema.safeParse({ ...VALID, subjects: [] }).success).toBe(false);
  });

  it('rejects a negative hourly rate', () => {
    expect(TutorProfileSchema.safeParse({ ...VALID, hourlyRate: -5 }).success).toBe(false);
  });

  it('allows an empty biography, teaching philosophy, and certifications', () => {
    expect(
      TutorProfileSchema.safeParse({
        ...VALID,
        biography: '',
        teachingPhilosophy: '',
        certifications: '',
      }).success,
    ).toBe(true);
  });
});
