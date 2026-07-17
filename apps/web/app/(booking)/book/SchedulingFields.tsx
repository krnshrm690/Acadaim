'use client';

import { memo } from 'react';
import { DsCard } from '@acadaim/design-system';
import { WEEKLY_FREQUENCY_OPTIONS, type WeeklyFrequency } from './_lib/bookingSchema';

export interface SchedulingFieldsProps {
  weeklyFrequency: WeeklyFrequency;
  onWeeklyFrequencyChange: (value: WeeklyFrequency) => void;
  preferredStartDate: string;
  onPreferredStartDateChange: (value: string) => void;
  preferredStartDateError?: string;
  minDate: string;
}

function SchedulingFieldsImpl({
  weeklyFrequency,
  onWeeklyFrequencyChange,
  preferredStartDate,
  onPreferredStartDateChange,
  preferredStartDateError,
  minDate,
}: SchedulingFieldsProps) {
  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
          Scheduling
        </h2>

        <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend className="field-label" style={{ padding: 0, marginBottom: 8 }}>
            Weekly frequency
          </legend>
          <div className="field-radio-group">
            {WEEKLY_FREQUENCY_OPTIONS.map((option) => (
              <label key={option.value} className="field-radio-row">
                <input
                  type="radio"
                  name="weeklyFrequency"
                  value={option.value}
                  checked={weeklyFrequency === option.value}
                  onChange={() => onWeeklyFrequencyChange(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field-group">
          <label className="field-label" htmlFor="booking-start-date">
            Preferred start date
          </label>
          <input
            id="booking-start-date"
            type="date"
            className="field-input"
            value={preferredStartDate}
            min={minDate}
            onChange={(e) => onPreferredStartDateChange(e.target.value)}
            required
            aria-invalid={preferredStartDateError ? 'true' : undefined}
            aria-describedby={preferredStartDateError ? 'booking-start-date-error' : undefined}
          />
          {preferredStartDateError ? (
            <p
              id="booking-start-date-error"
              style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}
            >
              {preferredStartDateError}
            </p>
          ) : null}
        </div>
      </div>
    </DsCard>
  );
}

export const SchedulingFields = memo(SchedulingFieldsImpl);
