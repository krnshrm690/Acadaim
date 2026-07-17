'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import type { AvailabilitySlot, SortKey } from './data';
import { DEFAULT_FILTERS, type TutorFilters } from './filtering';

const SORT_KEYS: SortKey[] = [
  'recommended',
  'rating-desc',
  'price-asc',
  'price-desc',
  'experience-desc',
  'newest',
];
const AVAILABILITY_KEYS: AvailabilitySlot[] = ['weekday-mornings', 'weekday-evenings', 'weekends'];
const MODE_KEYS = ['any', 'online', 'offline'] as const;

function parseNumber(value: string | null): number | null {
  if (value === null) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseFilters(params: URLSearchParams): TutorFilters {
  const sort = params.get('sort');
  const mode = params.get('mode');
  const availability = params.get('availability');

  return {
    q: params.get('q') ?? '',
    subject: params.get('subject') ?? '',
    country: params.get('country') ?? '',
    language: params.get('language') ?? '',
    priceMin: parseNumber(params.get('priceMin')),
    priceMax: parseNumber(params.get('priceMax')),
    experienceMin: parseNumber(params.get('experience')) ?? 0,
    ratingMin: parseNumber(params.get('rating')) ?? 0,
    availability:
      availability && AVAILABILITY_KEYS.includes(availability as AvailabilitySlot)
        ? (availability as AvailabilitySlot)
        : '',
    mode:
      mode && (MODE_KEYS as readonly string[]).includes(mode)
        ? (mode as TutorFilters['mode'])
        : 'any',
    instantOnly: params.get('instant') === '1',
    sort: sort && SORT_KEYS.includes(sort as SortKey) ? (sort as SortKey) : 'recommended',
    page: Math.max(1, parseNumber(params.get('page')) ?? 1),
  };
}

function serializeFilters(filters: TutorFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.subject) params.set('subject', filters.subject);
  if (filters.country) params.set('country', filters.country);
  if (filters.language) params.set('language', filters.language);
  if (filters.priceMin != null) params.set('priceMin', String(filters.priceMin));
  if (filters.priceMax != null) params.set('priceMax', String(filters.priceMax));
  if (filters.experienceMin > 0) params.set('experience', String(filters.experienceMin));
  if (filters.ratingMin > 0) params.set('rating', String(filters.ratingMin));
  if (filters.availability) params.set('availability', filters.availability);
  if (filters.mode !== 'any') params.set('mode', filters.mode);
  if (filters.instantOnly) params.set('instant', '1');
  if (filters.sort !== 'recommended') params.set('sort', filters.sort);
  if (filters.page > 1) params.set('page', String(filters.page));
  return params;
}

/**
 * Search/filter/sort/pagination state lives entirely in the URL — so a
 * filtered view is shareable/bookmarkable and survives a refresh, with no
 * client store of its own to keep in sync.
 */
export function useTutorFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const applyFilters = useCallback(
    (next: TutorFilters) => {
      const qs = serializeFilters(next).toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname],
  );

  /** Any change other than an explicit page navigation resets back to page 1. */
  const updateFilters = useCallback(
    (patch: Partial<TutorFilters>) => {
      const page = 'page' in patch ? (patch.page ?? filters.page) : 1;
      applyFilters({ ...filters, ...patch, page });
    },
    [filters, applyFilters],
  );

  const setPage = useCallback(
    (page: number) => {
      applyFilters({ ...filters, page });
    },
    [filters, applyFilters],
  );

  const resetFilters = useCallback(() => {
    applyFilters(DEFAULT_FILTERS);
  }, [applyFilters]);

  return { filters, updateFilters, setPage, resetFilters };
}
