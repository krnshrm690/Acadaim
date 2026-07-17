'use client';

import { useMemo } from 'react';
import { PAGE_SIZE, TUTORS } from './data';
import { FiltersBottomSheet } from './FiltersBottomSheet';
import { FiltersSidebar } from './FiltersSidebar';
import { filterTutors, paginate, sortTutors } from './filtering';
import { NoResults } from './NoResults';
import { SearchBar } from './SearchBar';
import { SortSelect } from './SortSelect';
import { TutorCard } from './TutorCard';
import { TutorsPagination } from './TutorsPagination';
import { useTutorFilters } from './useTutorFilters';

export function TutorsPageClient() {
  const { filters, updateFilters, setPage, resetFilters } = useTutorFilters();

  // Single memo keyed on the (URL-derived) filters object — filtering,
  // sorting, and pagination only ever re-run when a search/filter/sort/page
  // value actually changes, not on every render.
  const { items, totalPages, total } = useMemo(() => {
    const filtered = filterTutors(TUTORS, filters);
    const sorted = sortTutors(filtered, filters.sort);
    return paginate(sorted, filters.page, PAGE_SIZE);
  }, [filters]);

  return (
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
      <div style={{ maxWidth: 720, marginBottom: 32 }}>
        <h1
          style={{
            font: 'var(--text-display-4)',
            color: 'var(--text-primary)',
            margin: '0 0 12px',
          }}
        >
          Find your perfect tutor
        </h1>
        <p
          style={{
            font: 'var(--text-body-lg)',
            color: 'var(--text-secondary)',
            margin: '0 0 24px',
          }}
        >
          Browse verified tutors by subject, country, language, price, and more.
        </p>
        <SearchBar value={filters.q} onSearch={(q) => updateFilters({ q })} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <p
          aria-live="polite"
          style={{ font: 'var(--text-body-md-medium)', color: 'var(--text-primary)', margin: 0 }}
        >
          {total} {total === 1 ? 'tutor' : 'tutors'} found
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <FiltersBottomSheet
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            resultCount={total}
          />
          <SortSelect value={filters.sort} onChange={(sort) => updateFilters({ sort })} />
        </div>
      </div>

      <div className="tutors-layout">
        <FiltersSidebar filters={filters} onChange={updateFilters} onReset={resetFilters} />

        <div>
          {items.length === 0 ? (
            <NoResults onReset={resetFilters} />
          ) : (
            <>
              <ul
                aria-label="Tutor results"
                className="grid-auto"
                style={
                  {
                    '--grid-cols': 3,
                    '--grid-cols-tablet': 2,
                    padding: 0,
                    margin: 0,
                    listStyle: 'none',
                  } as React.CSSProperties
                }
              >
                {items.map((tutor) => (
                  <li key={tutor.id}>
                    <TutorCard tutor={tutor} />
                  </li>
                ))}
              </ul>
              <TutorsPagination page={filters.page} totalPages={totalPages} onChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
