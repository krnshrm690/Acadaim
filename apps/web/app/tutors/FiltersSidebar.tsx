'use client';

import { DsButton } from '@acadaim/design-system';
import { FilterControls } from './FilterControls';
import { isDefaultFilters, type TutorFilters } from './filtering';

export function FiltersSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: TutorFilters;
  onChange: (patch: Partial<TutorFilters>) => void;
  onReset: () => void;
}) {
  return (
    <aside
      className="filters-sidebar"
      aria-label="Filter tutors"
      style={{ position: 'sticky', top: 24 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-4)',
        }}
      >
        <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>Filters</h2>
        {!isDefaultFilters(filters) && (
          <DsButton variant="ghost" size="sm" onClick={onReset}>
            Reset
          </DsButton>
        )}
      </div>
      <FilterControls filters={filters} onChange={onChange} idPrefix="sidebar" />
    </aside>
  );
}
