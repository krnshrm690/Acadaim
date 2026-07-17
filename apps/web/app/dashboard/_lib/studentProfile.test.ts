import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildDefaultProfile,
  readStudentProfile,
  StudentProfileSchema,
  writeStudentProfile,
} from './studentProfile';

beforeEach(() => {
  window.localStorage.clear();
});

describe('buildDefaultProfile', () => {
  it('seeds name/email from the session when provided', () => {
    const profile = buildDefaultProfile('Jane Student', 'jane@example.com');
    expect(profile.name).toBe('Jane Student');
    expect(profile.email).toBe('jane@example.com');
  });

  it('falls back to empty strings when no session values are given', () => {
    const profile = buildDefaultProfile(null, null);
    expect(profile.name).toBe('');
    expect(profile.email).toBe('');
  });
});

describe('student profile storage', () => {
  it('returns null when nothing has been saved', () => {
    expect(readStudentProfile()).toBeNull();
  });

  it('round-trips a saved profile', () => {
    const profile = {
      ...buildDefaultProfile('Jane Student', 'jane@example.com'),
      country: 'Canada',
      timezone: 'America/Toronto',
    };
    writeStudentProfile(profile);
    expect(readStudentProfile()).toEqual(profile);
  });
});

describe('StudentProfileSchema', () => {
  const VALID = {
    name: 'Jane Student',
    email: 'jane@example.com',
    country: 'Canada',
    timezone: 'America/Toronto',
    preferredLanguage: 'English',
    learningGoals: 'Improve my algebra grade.',
    educationLevel: 'Secondary school',
    biography: 'Enjoys physics and music.',
  };

  it('accepts a fully valid profile', () => {
    expect(StudentProfileSchema.safeParse(VALID).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    expect(StudentProfileSchema.safeParse({ ...VALID, email: 'not-an-email' }).success).toBe(false);
  });

  it('rejects an empty name', () => {
    expect(StudentProfileSchema.safeParse({ ...VALID, name: '  ' }).success).toBe(false);
  });

  it('allows an empty biography and learning goals (optional free text)', () => {
    expect(
      StudentProfileSchema.safeParse({ ...VALID, biography: '', learningGoals: '' }).success,
    ).toBe(true);
  });

  it('rejects a biography over 500 characters', () => {
    expect(StudentProfileSchema.safeParse({ ...VALID, biography: 'a'.repeat(501) }).success).toBe(
      false,
    );
  });
});
