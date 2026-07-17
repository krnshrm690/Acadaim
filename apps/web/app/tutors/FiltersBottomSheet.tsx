'use client';

import { useEffect, useState } from 'react';
import { DsBottomSheet, DsButton, DsIcon } from '@acadaim/design-system';
import { FilterControls } from './FilterControls';
import { isDefaultFilters, type TutorFilters } from './filtering';

export function FiltersBottomSheet({
  filters,
  onChange,
  onReset,
  resultCount,
}: {
  filters: TutorFilters;
  onChange: (patch: Partial<TutorFilters>) => void;
  onReset: () => void;
  resultCount: number;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div className="filters-mobile-trigger">
      <DsButton
        variant="outline"
        size="md"
        icon={<DsIcon name="sliders-horizontal" size={18} />}
        onClick={() => setOpen(true)}
      >
        {isDefaultFilters(filters) ? 'Filters' : 'Filters · Active'}
      </DsButton>

      {open && (
        // DsBottomSheet's scrim uses `position: absolute; inset: 0`
        // (packages/design-system/vendor/ds-bundle.js) — with no positioned
        // ancestor that resolves against the whole scrollable document, not
        // the viewport, so opening it partway down a long tutor list would
        // render it off-screen. This fixed wrapper gives it a viewport-sized
        // positioned containing block instead, without touching the vendor
        // bundle. DsBottomSheet also has no built-in focus trap or Escape
        // handling, so both are added here.
        <div style={{ position: 'fixed', inset: 0, zIndex: 80 }}>
          <DsBottomSheet open={open} title="Filters" onClose={() => setOpen(false)} snap={85}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <FilterControls filters={filters} onChange={onChange} idPrefix="sheet" />
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <DsButton variant="outline" size="md" fullWidth onClick={onReset}>
                  Reset
                </DsButton>
                <DsButton variant="primary" size="md" fullWidth onClick={() => setOpen(false)}>
                  Show {resultCount} {resultCount === 1 ? 'tutor' : 'tutors'}
                </DsButton>
              </div>
            </div>
          </DsBottomSheet>
        </div>
      )}
    </div>
  );
}
