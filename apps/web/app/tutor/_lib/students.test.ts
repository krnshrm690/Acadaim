import { describe, expect, it } from 'vitest';
import { filterStudents, getStudents } from './students';

describe('getStudents', () => {
  it('returns a non-empty roster', () => {
    expect(getStudents().length).toBeGreaterThan(0);
  });

  it('every student has a valid subject list, country, plan, and status', () => {
    for (const student of getStudents()) {
      expect(student.subjects.length).toBeGreaterThan(0);
      expect(student.country.length).toBeGreaterThan(0);
      expect(['Trial', 'Single Lessons', 'Weekly Package', 'Intensive Package']).toContain(
        student.plan,
      );
      expect(['active', 'completed', 'archived']).toContain(student.status);
      expect(student.progress).toBeGreaterThanOrEqual(0);
      expect(student.progress).toBeLessThanOrEqual(100);
    }
  });

  it('is deterministic across calls', () => {
    expect(getStudents()).toEqual(getStudents());
  });
});

describe('filterStudents', () => {
  const students = getStudents();

  it('filters by status', () => {
    const active = filterStudents(students, 'active', '');
    expect(active.every((s) => s.status === 'active')).toBe(true);
  });

  it('returns everyone for status "all"', () => {
    expect(filterStudents(students, 'all', '')).toHaveLength(students.length);
  });

  it('filters by name query, case-insensitively', () => {
    const target = students[0]!;
    const results = filterStudents(students, 'all', target.name.toUpperCase());
    expect(results.some((s) => s.id === target.id)).toBe(true);
  });

  it('filters by subject query', () => {
    const target = students.find((s) => s.subjects.length > 0)!;
    const results = filterStudents(students, 'all', target.subjects[0]!);
    expect(results.every((s) => s.subjects.some((subj) => subj.includes(target.subjects[0]!)))).toBe(
      true,
    );
  });
});
