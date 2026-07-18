import { describe, expect, it } from 'vitest';
import { getSchedule, getTodaysLessons, getUpcomingLessons } from './schedule';

describe('getSchedule', () => {
  it('returns a non-empty list with every status represented', () => {
    const lessons = getSchedule();
    expect(lessons.length).toBeGreaterThan(0);
    expect(lessons.some((l) => l.status === 'upcoming')).toBe(true);
    expect(lessons.some((l) => l.status === 'completed')).toBe(true);
    expect(lessons.some((l) => l.status === 'cancelled')).toBe(true);
  });

  it('every lesson has a resolvable student, subject, date, and time', () => {
    for (const lesson of getSchedule()) {
      expect(lesson.studentName.length).toBeGreaterThan(0);
      expect(lesson.subject.length).toBeGreaterThan(0);
      expect(lesson.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(lesson.time).toMatch(/^\d{2}:\d{2}$/);
    }
  });

  it('is deterministic across calls', () => {
    expect(getSchedule()).toEqual(getSchedule());
  });
});

describe('getTodaysLessons', () => {
  it('only returns lessons dated today', () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const lesson of getTodaysLessons()) {
      expect(lesson.date).toBe(today);
    }
  });
});

describe('getUpcomingLessons', () => {
  it('only returns upcoming lessons, sorted chronologically', () => {
    const upcoming = getUpcomingLessons();
    expect(upcoming.every((l) => l.status === 'upcoming')).toBe(true);
    for (let i = 1; i < upcoming.length; i += 1) {
      const prev = `${upcoming[i - 1]!.date}T${upcoming[i - 1]!.time}`;
      const curr = `${upcoming[i]!.date}T${upcoming[i]!.time}`;
      expect(prev.localeCompare(curr)).toBeLessThanOrEqual(0);
    }
  });
});
