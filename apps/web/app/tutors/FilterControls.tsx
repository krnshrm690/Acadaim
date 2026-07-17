'use client';

import type { ChangeEvent } from 'react';
import {
  AVAILABILITY_OPTIONS,
  COUNTRIES,
  EXPERIENCE_OPTIONS,
  LANGUAGES,
  RATING_OPTIONS,
  SUBJECTS,
} from './data';
import type { TutorFilters } from './filtering';

export function FilterControls({
  filters,
  onChange,
  idPrefix,
}: {
  filters: TutorFilters;
  onChange: (patch: Partial<TutorFilters>) => void;
  /** Bottom sheet and sidebar render the same fields at the same time — ids must not collide. */
  idPrefix: string;
}) {
  function numberOrNull(event: ChangeEvent<HTMLInputElement>): number | null {
    const value = event.target.value;
    return value === '' ? null : Number(value);
  }

  return (
    <div className="filters-grid">
      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-subject`}>
          Subject
        </label>
        <select
          id={`${idPrefix}-subject`}
          className="field-select"
          value={filters.subject}
          onChange={(e) => onChange({ subject: e.target.value })}
        >
          <option value="">Any subject</option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-country`}>
          Country
        </label>
        <select
          id={`${idPrefix}-country`}
          className="field-select"
          value={filters.country}
          onChange={(e) => onChange({ country: e.target.value })}
        >
          <option value="">Any country</option>
          {COUNTRIES.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-language`}>
          Language
        </label>
        <select
          id={`${idPrefix}-language`}
          className="field-select"
          value={filters.language}
          onChange={(e) => onChange({ language: e.target.value })}
        >
          <option value="">Any language</option>
          {LANGUAGES.map((language) => (
            <option key={language} value={language}>
              {language}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <span className="field-label" id={`${idPrefix}-price-label`}>
          Price range ($/hr)
        </span>
        <div
          style={{ display: 'flex', gap: 'var(--space-3)' }}
          role="group"
          aria-labelledby={`${idPrefix}-price-label`}
        >
          <div style={{ flex: 1 }}>
            <label
              className="field-label"
              htmlFor={`${idPrefix}-price-min`}
              style={{ fontWeight: 400 }}
            >
              Min
            </label>
            <input
              id={`${idPrefix}-price-min`}
              className="field-input"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="$0"
              value={filters.priceMin ?? ''}
              onChange={(e) => onChange({ priceMin: numberOrNull(e) })}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label
              className="field-label"
              htmlFor={`${idPrefix}-price-max`}
              style={{ fontWeight: 400 }}
            >
              Max
            </label>
            <input
              id={`${idPrefix}-price-max`}
              className="field-input"
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="Any"
              value={filters.priceMax ?? ''}
              onChange={(e) => onChange({ priceMax: numberOrNull(e) })}
            />
          </div>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-experience`}>
          Experience
        </label>
        <select
          id={`${idPrefix}-experience`}
          className="field-select"
          value={String(filters.experienceMin)}
          onChange={(e) => onChange({ experienceMin: Number(e.target.value) })}
        >
          {EXPERIENCE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-rating`}>
          Rating
        </label>
        <select
          id={`${idPrefix}-rating`}
          className="field-select"
          value={String(filters.ratingMin)}
          onChange={(e) => onChange({ ratingMin: Number(e.target.value) })}
        >
          {RATING_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor={`${idPrefix}-availability`}>
          Availability
        </label>
        <select
          id={`${idPrefix}-availability`}
          className="field-select"
          value={filters.availability}
          onChange={(e) =>
            onChange({ availability: e.target.value as TutorFilters['availability'] })
          }
        >
          <option value="">Any time</option>
          {AVAILABILITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend className="field-label" style={{ padding: 0, marginBottom: 'var(--space-2)' }}>
          Lesson format
        </legend>
        <div className="field-radio-group">
          {(
            [
              ['any', 'Online or in-person'],
              ['online', 'Online only'],
              ['offline', 'In-person only'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="field-radio-row">
              <input
                type="radio"
                name={`${idPrefix}-mode`}
                value={value}
                checked={filters.mode === value}
                onChange={() => onChange({ mode: value })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field-checkbox-row">
        <input
          type="checkbox"
          checked={filters.instantOnly}
          onChange={(e) => onChange({ instantOnly: e.target.checked })}
        />
        Instant booking only
      </label>
    </div>
  );
}
