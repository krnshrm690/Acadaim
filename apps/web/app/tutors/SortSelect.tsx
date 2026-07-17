'use client';

import { SORT_OPTIONS, type SortKey } from './data';

export function SortSelect({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (sort: SortKey) => void;
}) {
  return (
    <div className="field-group" style={{ minWidth: 200 }}>
      <label className="field-label" htmlFor="tutors-sort">
        Sort by
      </label>
      <select
        id="tutors-sort"
        className="field-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortKey)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
