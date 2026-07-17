import { describe, expect, it } from 'vitest';
import {
  BookingSchema,
  BookTrialInputSchema,
  MoneySchema,
  ProgressSchema,
  SubjectSchema,
  TutorProfileSchema,
  UserSchema,
} from './domain';
import { RoleSchema } from './roles';

describe('RoleSchema', () => {
  it('accepts every documented role', () => {
    for (const role of ['student', 'parent', 'teacher', 'admin']) {
      expect(RoleSchema.parse(role)).toBe(role);
    }
  });

  it('rejects a role outside the permissions matrix', () => {
    expect(RoleSchema.safeParse('super-admin').success).toBe(false);
  });
});

describe('UserSchema', () => {
  const valid = {
    id: 'u_1',
    email: 'parent@example.com',
    name: 'Sarah M.',
    role: 'parent',
    locale: 'en',
    market: 'CA',
    avatarUrl: null,
    status: 'active',
    createdAt: '2026-07-16T00:00:00Z',
  };

  it('parses a well-formed user and coerces createdAt to a Date', () => {
    const result = UserSchema.parse(valid);
    expect(result.createdAt).toBeInstanceOf(Date);
    expect(result.email).toBe('parent@example.com');
  });

  it('rejects an invalid email', () => {
    expect(UserSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false);
  });

  it('rejects an unknown status', () => {
    expect(UserSchema.safeParse({ ...valid, status: 'banned' }).success).toBe(false);
  });
});

describe('MoneySchema', () => {
  it('requires an integer minor-units amount and a 3-letter currency', () => {
    expect(MoneySchema.safeParse({ amountMinorUnits: 12900, currency: 'USD' }).success).toBe(true);
  });

  it('rejects a fractional amount — money is always integer minor units', () => {
    expect(MoneySchema.safeParse({ amountMinorUnits: 129.5, currency: 'USD' }).success).toBe(false);
  });

  it('rejects a malformed currency code', () => {
    expect(MoneySchema.safeParse({ amountMinorUnits: 12900, currency: 'US' }).success).toBe(false);
  });
});

describe('SubjectSchema', () => {
  it('parses a catalog subject', () => {
    expect(
      SubjectSchema.safeParse({
        id: 's_1',
        name: 'Mathematics',
        slug: 'mathematics',
        category: 'stem',
        description: 'Arithmetic through calculus.',
        icon: 'sigma',
      }).success,
    ).toBe(true);
  });
});

describe('TutorProfileSchema', () => {
  it('accepts a null rating and verifiedAt for a not-yet-verified tutor', () => {
    const result = TutorProfileSchema.safeParse({
      userId: 'u_2',
      headline: 'Mathematics & Physics',
      bio: 'IB and A-Level specialist.',
      rateMinorUnits: 3200,
      currency: 'USD',
      rating: null,
      verifiedAt: null,
    });
    expect(result.success).toBe(true);
  });

  it('rejects a negative rate', () => {
    const result = TutorProfileSchema.safeParse({
      userId: 'u_2',
      headline: 'x',
      bio: 'x',
      rateMinorUnits: -100,
      currency: 'USD',
      rating: null,
      verifiedAt: null,
    });
    expect(result.success).toBe(false);
  });
});

describe('BookingSchema', () => {
  it('parses a trial booking', () => {
    const result = BookingSchema.safeParse({
      id: 'b_1',
      studentId: 'u_3',
      tutorId: 'u_2',
      subjectId: 's_1',
      curriculumId: null,
      start: '2026-07-20T16:00:00Z',
      status: 'pending',
      isTrial: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects a status outside the documented set', () => {
    const result = BookingSchema.safeParse({
      id: 'b_1',
      studentId: 'u_3',
      tutorId: 'u_2',
      subjectId: 's_1',
      curriculumId: null,
      start: '2026-07-20T16:00:00Z',
      status: 'in_progress',
      isTrial: true,
    });
    expect(result.success).toBe(false);
  });
});

describe('BookTrialInputSchema', () => {
  it('requires a valid student email', () => {
    const base = {
      subjectId: 's_1',
      tutorId: 'u_2',
      start: '2026-07-20T16:00:00Z',
      timezone: 'America/Toronto',
      studentName: 'Alex M.',
    };
    expect(BookTrialInputSchema.safeParse({ ...base, studentEmail: 'alex@example.com' }).success).toBe(true);
    expect(BookTrialInputSchema.safeParse({ ...base, studentEmail: 'not-an-email' }).success).toBe(false);
  });
});

describe('ProgressSchema', () => {
  it('clamps mastery to the 0-1 range', () => {
    const base = { id: 'p_1', studentId: 'u_3', subjectId: 's_1', topic: 'Derivatives', updatedAt: '2026-07-16T00:00:00Z' };
    expect(ProgressSchema.safeParse({ ...base, mastery: 0.68 }).success).toBe(true);
    expect(ProgressSchema.safeParse({ ...base, mastery: 1.5 }).success).toBe(false);
    expect(ProgressSchema.safeParse({ ...base, mastery: -0.1 }).success).toBe(false);
  });
});
