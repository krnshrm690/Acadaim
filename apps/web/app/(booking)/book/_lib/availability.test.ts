import { describe, expect, it } from 'vitest';
import { getTutorProfile } from '../../../tutors/[id]/profileData';
import { getAvailableDays, TIMEZONES } from './availability';

describe('getAvailableDays', () => {
  const profile = getTutorProfile('tutor-1');
  if (!profile) throw new Error('fixture tutor-1 missing');

  it('only returns days within the requested window', () => {
    const days = getAvailableDays(profile, 14);
    const today = new Date();
    const cutoff = new Date(today);
    cutoff.setDate(cutoff.getDate() + 14);

    for (const day of days) {
      const date = new Date(day.date);
      expect(date.getTime()).toBeGreaterThan(today.getTime());
      expect(date.getTime()).toBeLessThanOrEqual(cutoff.getTime());
    }
  });

  it('every returned day has at least one slot', () => {
    const days = getAvailableDays(profile, 14);
    for (const day of days) {
      expect(day.slots.length).toBeGreaterThan(0);
    }
  });

  it('every slot has a time and a human-readable label', () => {
    const days = getAvailableDays(profile, 14);
    for (const day of days) {
      for (const slot of day.slots) {
        expect(slot.time).toMatch(/^\d{2}:\d{2}$/);
        expect(slot.label.length).toBeGreaterThan(0);
      }
    }
  });

  it('respects a shorter window', () => {
    const days = getAvailableDays(profile, 3);
    // Compute the exact same 3 candidate calendar dates the implementation
    // would offset from "today" — comparing raw ms/86_400_000 across a
    // local-time "now" and a UTC-midnight ISO date doesn't reliably land on
    // whole-day boundaries near local midnight/DST changes.
    const candidates = new Set<string>();
    const today = new Date();
    for (let offset = 1; offset <= 3; offset += 1) {
      const date = new Date(today);
      date.setDate(date.getDate() + offset);
      candidates.add(date.toISOString().slice(0, 10));
    }

    for (const day of days) {
      expect(candidates.has(day.date)).toBe(true);
    }
  });

  it('produces the same result for the same profile within a run (deterministic weekly pattern)', () => {
    const first = getAvailableDays(profile, 14);
    const second = getAvailableDays(profile, 14);
    expect(second).toEqual(first);
  });
});

describe('TIMEZONES', () => {
  it('is a non-empty list of unique IANA-style zone names', () => {
    expect(TIMEZONES.length).toBeGreaterThan(0);
    expect(new Set(TIMEZONES).size).toBe(TIMEZONES.length);
  });
});
