import { describe, expect, it } from 'vitest';
import { TUTORS } from '../data';
import { getAllTutorIds, getSimilarTutors, getTutorProfile } from './profileData';

describe('getAllTutorIds', () => {
  it('returns one id per tutor in the catalog', () => {
    expect(getAllTutorIds()).toHaveLength(TUTORS.length);
    expect(new Set(getAllTutorIds()).size).toBe(TUTORS.length);
  });
});

describe('getTutorProfile', () => {
  it('returns undefined for an unknown id', () => {
    expect(getTutorProfile('not-a-real-id')).toBeUndefined();
  });

  it('returns a profile that extends the base tutor record', () => {
    const tutor = TUTORS[0] as (typeof TUTORS)[number];
    const profile = getTutorProfile(tutor.id);
    expect(profile).toBeDefined();
    expect(profile?.name).toBe(tutor.name);
    expect(profile?.rating).toBe(tutor.rating);
  });

  it('is deterministic — the same id always returns identical content', () => {
    const a = getTutorProfile('tutor-5');
    const b = getTutorProfile('tutor-5');
    expect(a).toEqual(b);
  });

  it('every profile has at least one subject detail per subject taught', () => {
    for (const tutor of TUTORS) {
      const profile = getTutorProfile(tutor.id);
      expect(profile?.subjectDetails.length).toBe(tutor.subjects.length);
      for (const detail of profile?.subjectDetails ?? []) {
        expect(tutor.subjects).toContain(detail.subject);
        expect(detail.examBoards.length).toBeGreaterThan(0);
      }
    }
  });

  it('every profile has a non-empty timeline with education, a teaching position, and a certification', () => {
    for (const tutor of TUTORS) {
      const profile = getTutorProfile(tutor.id);
      const types = profile?.timeline.map((entry) => entry.type) ?? [];
      expect(types).toContain('education');
      expect(types).toContain('position');
      expect(types).toContain('certification');
    }
  });

  it('every profile has 4-6 reviews, each referencing the tutor by name (not the reviewer)', () => {
    for (const tutor of TUTORS) {
      const profile = getTutorProfile(tutor.id);
      const reviews = profile?.studentReviews ?? [];
      expect(reviews.length).toBeGreaterThanOrEqual(4);
      expect(reviews.length).toBeLessThanOrEqual(6);

      for (const review of reviews) {
        expect(review.rating).toBeGreaterThanOrEqual(1);
        expect(review.rating).toBeLessThanOrEqual(5);
        expect(review.comment.length).toBeGreaterThan(0);
        // The reviewer's own name must never be the subject of their own review sentence.
        expect(review.comment.startsWith(review.studentName)).toBe(false);
      }
    }
  });

  it('every profile has a full weekly availability grid (7 days x 3 slots)', () => {
    for (const tutor of TUTORS) {
      const profile = getTutorProfile(tutor.id);
      expect(profile?.weeklyAvailability).toHaveLength(7);
      for (const day of profile?.weeklyAvailability ?? []) {
        expect(day.slots).toHaveLength(3);
      }
    }
  });

  it('statistics are internally consistent (non-negative, rating matches the base tutor)', () => {
    for (const tutor of TUTORS) {
      const profile = getTutorProfile(tutor.id);
      const stats = profile?.statistics;
      expect(stats?.lessonsTaught).toBeGreaterThan(0);
      expect(stats?.studentsCount).toBeGreaterThan(0);
      expect(stats?.studentsCount).toBeLessThanOrEqual(stats?.lessonsTaught ?? 0);
      expect(stats?.completionRate).toBeGreaterThanOrEqual(0);
      expect(stats?.completionRate).toBeLessThanOrEqual(100);
      expect(stats?.rating).toBe(tutor.rating);
    }
  });
});

describe('getSimilarTutors', () => {
  it('never includes the tutor itself', () => {
    const tutor = TUTORS[0] as (typeof TUTORS)[number];
    const similar = getSimilarTutors(tutor);
    expect(similar.some((t) => t.id === tutor.id)).toBe(false);
  });

  it('returns up to 4 tutors by default', () => {
    const tutor = TUTORS[0] as (typeof TUTORS)[number];
    expect(getSimilarTutors(tutor).length).toBeLessThanOrEqual(4);
  });

  it('prioritizes tutors who share at least one subject', () => {
    const tutor = TUTORS.find(
      (t) =>
        TUTORS.filter((o) => o.subjects.some((s) => t.subjects.includes(s)) && o.id !== t.id)
          .length >= 2,
    )!;
    const similar = getSimilarTutors(tutor, 2);
    for (const candidate of similar) {
      expect(candidate.subjects.some((s) => tutor.subjects.includes(s))).toBe(true);
    }
  });

  it('respects a custom count', () => {
    const tutor = TUTORS[0] as (typeof TUTORS)[number];
    expect(getSimilarTutors(tutor, 2)).toHaveLength(2);
  });
});
