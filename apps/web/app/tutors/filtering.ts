import type { AvailabilitySlot, SortKey, Tutor } from './data';

export interface TutorFilters {
  q: string;
  subject: string;
  country: string;
  language: string;
  priceMin: number | null;
  priceMax: number | null;
  experienceMin: number;
  ratingMin: number;
  availability: AvailabilitySlot | '';
  mode: 'any' | 'online' | 'offline';
  instantOnly: boolean;
  sort: SortKey;
  page: number;
}

export const DEFAULT_FILTERS: TutorFilters = {
  q: '',
  subject: '',
  country: '',
  language: '',
  priceMin: null,
  priceMax: null,
  experienceMin: 0,
  ratingMin: 0,
  availability: '',
  mode: 'any',
  instantOnly: false,
  sort: 'recommended',
  page: 1,
};

export function isDefaultFilters(filters: TutorFilters): boolean {
  return (
    filters.q === '' &&
    filters.subject === '' &&
    filters.country === '' &&
    filters.language === '' &&
    filters.priceMin === null &&
    filters.priceMax === null &&
    filters.experienceMin === 0 &&
    filters.ratingMin === 0 &&
    filters.availability === '' &&
    filters.mode === 'any' &&
    !filters.instantOnly
  );
}

/** Search matches tutor name, subjects, and bio/tag keywords — case-insensitive substring. */
export function filterTutors(tutors: Tutor[], filters: TutorFilters): Tutor[] {
  const q = filters.q.trim().toLowerCase();

  return tutors.filter((tutor) => {
    if (q) {
      const haystack =
        `${tutor.name} ${tutor.subjects.join(' ')} ${tutor.tags.join(' ')} ${tutor.bio}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.subject && !tutor.subjects.includes(filters.subject)) return false;
    if (filters.country && tutor.country !== filters.country) return false;
    if (filters.language && !tutor.languages.includes(filters.language)) return false;
    if (filters.priceMin != null && tutor.rate < filters.priceMin) return false;
    if (filters.priceMax != null && tutor.rate > filters.priceMax) return false;
    if (filters.experienceMin > 0 && tutor.experienceYears < filters.experienceMin) return false;
    if (filters.ratingMin > 0 && tutor.rating < filters.ratingMin) return false;
    if (filters.availability && !tutor.availability.includes(filters.availability)) return false;
    if (filters.mode === 'online' && !tutor.online) return false;
    if (filters.mode === 'offline' && !tutor.offline) return false;
    if (filters.instantOnly && !tutor.instantBooking) return false;
    return true;
  });
}

/** "Recommended" proxy: rating carries the most weight, review volume and verification break ties. */
export function recommendedScore(tutor: Tutor): number {
  return tutor.rating * 20 + Math.min(tutor.reviews, 300) / 10 + (tutor.verified ? 5 : 0);
}

export function sortTutors(tutors: Tutor[], sort: SortKey): Tutor[] {
  const sorted = [...tutors];
  switch (sort) {
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.rate - b.rate);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.rate - a.rate);
      break;
    case 'experience-desc':
      sorted.sort((a, b) => b.experienceYears - a.experienceYears);
      break;
    case 'newest':
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => recommendedScore(b) - recommendedScore(a));
  }
  return sorted;
}

export interface PaginatedResult<T> {
  items: T[];
  totalPages: number;
  page: number;
  total: number;
}

export function paginate<T>(items: T[], page: number, pageSize: number): PaginatedResult<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    totalPages,
    page: safePage,
    total: items.length,
  };
}
