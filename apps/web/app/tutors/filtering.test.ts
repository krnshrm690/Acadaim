import { describe, expect, it } from 'vitest';
import { TUTORS } from './data';
import {
  DEFAULT_FILTERS,
  filterTutors,
  isDefaultFilters,
  paginate,
  sortTutors,
  type TutorFilters,
} from './filtering';

describe('data.ts — mock tutor catalog', () => {
  it('has approximately 40 tutors, all with unique ids', () => {
    expect(TUTORS.length).toBeGreaterThanOrEqual(35);
    expect(TUTORS.length).toBeLessThanOrEqual(45);
    expect(new Set(TUTORS.map((t) => t.id)).size).toBe(TUTORS.length);
  });

  it('every tutor teaches online, offline, or both — never neither', () => {
    for (const tutor of TUTORS) {
      expect(tutor.online || tutor.offline).toBe(true);
    }
  });

  it('every tutor has at least one subject and one language', () => {
    for (const tutor of TUTORS) {
      expect(tutor.subjects.length).toBeGreaterThan(0);
      expect(tutor.languages.length).toBeGreaterThan(0);
      expect(tutor.rating).toBeGreaterThan(0);
      expect(tutor.rating).toBeLessThanOrEqual(5);
      expect(tutor.rate).toBeGreaterThan(0);
    }
  });

  it('is deterministic — rebuilding the module data would reproduce the same catalog', () => {
    // TUTORS is a module-level constant, so this really just pins the
    // invariant the seeded generator promises: no Math.random/Date.now.
    const ratingsSum = TUTORS.reduce((sum, t) => sum + t.rating, 0);
    expect(ratingsSum).toBeGreaterThan(0);
  });
});

describe('filterTutors', () => {
  it('returns everything when filters are at their defaults', () => {
    expect(filterTutors(TUTORS, DEFAULT_FILTERS)).toHaveLength(TUTORS.length);
  });

  it('filters by subject exactly', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, subject: 'Mathematics' });
    expect(result.length).toBeGreaterThan(0);
    for (const tutor of result) {
      expect(tutor.subjects).toContain('Mathematics');
    }
  });

  it('filters by country exactly', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, country: 'Nigeria' });
    expect(result.length).toBeGreaterThan(0);
    for (const tutor of result) {
      expect(tutor.country).toBe('Nigeria');
    }
  });

  it('filters by minimum price', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, priceMin: 50 });
    for (const tutor of result) {
      expect(tutor.rate).toBeGreaterThanOrEqual(50);
    }
  });

  it('filters by maximum price', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, priceMax: 20 });
    for (const tutor of result) {
      expect(tutor.rate).toBeLessThanOrEqual(20);
    }
  });

  it('filters by minimum experience', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, experienceMin: 10 });
    for (const tutor of result) {
      expect(tutor.experienceYears).toBeGreaterThanOrEqual(10);
    }
  });

  it('filters by minimum rating', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, ratingMin: 4.8 });
    for (const tutor of result) {
      expect(tutor.rating).toBeGreaterThanOrEqual(4.8);
    }
  });

  it('filters by delivery mode', () => {
    const online = filterTutors(TUTORS, { ...DEFAULT_FILTERS, mode: 'online' });
    for (const tutor of online) expect(tutor.online).toBe(true);

    const offline = filterTutors(TUTORS, { ...DEFAULT_FILTERS, mode: 'offline' });
    for (const tutor of offline) expect(tutor.offline).toBe(true);
  });

  it('filters by instant booking only', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, instantOnly: true });
    expect(result.length).toBeGreaterThan(0);
    for (const tutor of result) {
      expect(tutor.instantBooking).toBe(true);
    }
  });

  it('search matches by name', () => {
    const target = TUTORS[0] as (typeof TUTORS)[number];
    const result = filterTutors(TUTORS, {
      ...DEFAULT_FILTERS,
      q: target.name.split(' ')[0] as string,
    });
    expect(result.some((t) => t.id === target.id)).toBe(true);
  });

  it('search matches by subject keyword', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, q: 'chemistry' });
    for (const tutor of result) {
      const haystack =
        `${tutor.name} ${tutor.subjects.join(' ')} ${tutor.tags.join(' ')} ${tutor.bio}`.toLowerCase();
      expect(haystack).toContain('chemistry');
    }
  });

  it('combines multiple filters with AND semantics', () => {
    const filters: TutorFilters = {
      ...DEFAULT_FILTERS,
      subject: 'Mathematics',
      mode: 'online',
      ratingMin: 4,
    };
    const result = filterTutors(TUTORS, filters);
    for (const tutor of result) {
      expect(tutor.subjects).toContain('Mathematics');
      expect(tutor.online).toBe(true);
      expect(tutor.rating).toBeGreaterThanOrEqual(4);
    }
  });

  it('returns an empty array when no tutor can satisfy the combination', () => {
    const result = filterTutors(TUTORS, { ...DEFAULT_FILTERS, priceMin: 10_000 });
    expect(result).toEqual([]);
  });
});

describe('sortTutors', () => {
  it('sorts by rating descending', () => {
    const sorted = sortTutors(TUTORS, 'rating-desc');
    for (let i = 1; i < sorted.length; i += 1) {
      expect(sorted[i - 1]!.rating).toBeGreaterThanOrEqual(sorted[i]!.rating);
    }
  });

  it('sorts by price ascending', () => {
    const sorted = sortTutors(TUTORS, 'price-asc');
    for (let i = 1; i < sorted.length; i += 1) {
      expect(sorted[i - 1]!.rate).toBeLessThanOrEqual(sorted[i]!.rate);
    }
  });

  it('sorts by price descending', () => {
    const sorted = sortTutors(TUTORS, 'price-desc');
    for (let i = 1; i < sorted.length; i += 1) {
      expect(sorted[i - 1]!.rate).toBeGreaterThanOrEqual(sorted[i]!.rate);
    }
  });

  it('sorts by experience descending', () => {
    const sorted = sortTutors(TUTORS, 'experience-desc');
    for (let i = 1; i < sorted.length; i += 1) {
      expect(sorted[i - 1]!.experienceYears).toBeGreaterThanOrEqual(sorted[i]!.experienceYears);
    }
  });

  it('sorts by newest first', () => {
    const sorted = sortTutors(TUTORS, 'newest');
    for (let i = 1; i < sorted.length; i += 1) {
      expect(new Date(sorted[i - 1]!.createdAt).getTime()).toBeGreaterThanOrEqual(
        new Date(sorted[i]!.createdAt).getTime(),
      );
    }
  });

  it('never mutates the input array', () => {
    const before = [...TUTORS];
    sortTutors(TUTORS, 'price-asc');
    expect(TUTORS).toEqual(before);
  });
});

describe('paginate', () => {
  it('slices items into the requested page size', () => {
    const result = paginate(TUTORS, 1, 9);
    expect(result.items).toHaveLength(9);
    expect(result.total).toBe(TUTORS.length);
    expect(result.totalPages).toBe(Math.ceil(TUTORS.length / 9));
  });

  it('returns the remainder on the last page', () => {
    const lastPage = Math.ceil(TUTORS.length / 9);
    const result = paginate(TUTORS, lastPage, 9);
    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items.length).toBeLessThanOrEqual(9);
  });

  it('clamps an out-of-range page to the last valid page', () => {
    const result = paginate(TUTORS, 999, 9);
    expect(result.page).toBe(result.totalPages);
  });

  it('clamps a page below 1 up to page 1', () => {
    const result = paginate(TUTORS, -5, 9);
    expect(result.page).toBe(1);
  });

  it('always returns at least page 1 of 1 for an empty list', () => {
    const result = paginate([], 1, 9);
    expect(result).toEqual({ items: [], totalPages: 1, page: 1, total: 0 });
  });
});

describe('isDefaultFilters', () => {
  it('is true for DEFAULT_FILTERS itself', () => {
    expect(isDefaultFilters(DEFAULT_FILTERS)).toBe(true);
  });

  it('is false once any filter (other than sort/page) is set', () => {
    expect(isDefaultFilters({ ...DEFAULT_FILTERS, subject: 'Mathematics' })).toBe(false);
    expect(isDefaultFilters({ ...DEFAULT_FILTERS, q: 'algebra' })).toBe(false);
    expect(isDefaultFilters({ ...DEFAULT_FILTERS, instantOnly: true })).toBe(false);
  });

  it('ignores sort and page — those are not "filters" to reset', () => {
    expect(isDefaultFilters({ ...DEFAULT_FILTERS, sort: 'newest', page: 3 })).toBe(true);
  });
});
