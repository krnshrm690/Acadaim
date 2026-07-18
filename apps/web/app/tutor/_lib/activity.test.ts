import { describe, expect, it } from 'vitest';
import { getStudentActivity } from './activity';

describe('getStudentActivity', () => {
  it('returns a non-empty list', () => {
    expect(getStudentActivity().length).toBeGreaterThan(0);
  });

  it('every entry has a non-empty icon/title and a valid past timestamp', () => {
    const now = Date.now();
    for (const entry of getStudentActivity()) {
      expect(entry.icon.length).toBeGreaterThan(0);
      expect(entry.title.length).toBeGreaterThan(0);
      expect(new Date(entry.timestamp).getTime()).toBeLessThan(now);
    }
  });

  it('is ordered most-recent first', () => {
    const entries = getStudentActivity();
    for (let i = 1; i < entries.length; i += 1) {
      const prev = new Date(entries[i - 1]!.timestamp).getTime();
      const curr = new Date(entries[i]!.timestamp).getTime();
      expect(prev).toBeGreaterThan(curr);
    }
  });

  it('is deterministic across calls (same ids and titles in order)', () => {
    const strip = (entries: ReturnType<typeof getStudentActivity>) =>
      entries.map(({ id, title }) => ({ id, title }));
    expect(strip(getStudentActivity())).toEqual(strip(getStudentActivity()));
  });
});
