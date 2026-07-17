import { describe, expect, it } from 'vitest';
import { getFavouriteTutors } from './favouriteTutors';

describe('getFavouriteTutors', () => {
  it('returns an empty list for no saved ids', () => {
    expect(getFavouriteTutors([])).toEqual([]);
  });

  it('resolves saved ids to full tutor records', () => {
    const favourites = getFavouriteTutors(['tutor-1', 'tutor-3']);
    expect(favourites.map((t) => t.id).sort()).toEqual(['tutor-1', 'tutor-3']);
  });

  it('ignores unknown ids', () => {
    expect(getFavouriteTutors(['not-a-real-tutor'])).toEqual([]);
  });
});
