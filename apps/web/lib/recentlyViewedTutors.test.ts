import { beforeEach, describe, expect, it } from 'vitest';
import { readRecentlyViewedIds, recordTutorView } from './recentlyViewedTutors';

beforeEach(() => {
  window.localStorage.clear();
});

describe('recordTutorView / readRecentlyViewedIds', () => {
  it('returns an empty list when nothing has been viewed', () => {
    expect(readRecentlyViewedIds()).toEqual([]);
  });

  it('records a view and reads it back most-recent first', () => {
    recordTutorView('tutor-1');
    recordTutorView('tutor-2');
    expect(readRecentlyViewedIds()).toEqual(['tutor-2', 'tutor-1']);
  });

  it('moves a re-viewed tutor back to the front without duplicating it', () => {
    recordTutorView('tutor-1');
    recordTutorView('tutor-2');
    recordTutorView('tutor-1');
    expect(readRecentlyViewedIds()).toEqual(['tutor-1', 'tutor-2']);
  });

  it('caps the list at 10 entries', () => {
    for (let i = 1; i <= 12; i += 1) {
      recordTutorView(`tutor-${i}`);
    }
    const ids = readRecentlyViewedIds();
    expect(ids).toHaveLength(10);
    expect(ids[0]).toBe('tutor-12');
    expect(ids).not.toContain('tutor-1');
    expect(ids).not.toContain('tutor-2');
  });
});
