import { describe, expect, it } from 'vitest';
import { getActivityTimeline } from './activity';

describe('getActivityTimeline', () => {
  it('returns a non-empty list', () => {
    expect(getActivityTimeline().length).toBeGreaterThan(0);
  });

  it('every entry has a non-empty title and a valid past timestamp', () => {
    const now = Date.now();
    for (const entry of getActivityTimeline()) {
      expect(entry.title.length).toBeGreaterThan(0);
      const time = new Date(entry.timestamp).getTime();
      expect(time).toBeLessThan(now);
    }
  });

  it('is ordered most-recent first', () => {
    const entries = getActivityTimeline();
    for (let i = 1; i < entries.length; i += 1) {
      const prev = new Date(entries[i - 1]!.timestamp).getTime();
      const curr = new Date(entries[i]!.timestamp).getTime();
      expect(prev).toBeGreaterThan(curr);
    }
  });

  it('is deterministic across calls (same ids, types, and titles in order)', () => {
    // Timestamps are computed from Date.now() at call time, so two calls a
    // millisecond apart legitimately differ there — only the seeded content
    // (which tutor/subject/template got picked) needs to be reproducible.
    const strip = (entries: ReturnType<typeof getActivityTimeline>) =>
      entries.map(({ id, type, title }) => ({ id, type, title }));
    expect(strip(getActivityTimeline())).toEqual(strip(getActivityTimeline()));
  });
});
