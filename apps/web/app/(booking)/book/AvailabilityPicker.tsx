'use client';

import { memo, useMemo } from 'react';
import { DsCard } from '@acadaim/design-system';
import { TIMEZONES, type AvailableDay } from './_lib/availability';

export interface AvailabilityPickerProps {
  days: AvailableDay[];
  timezone: string;
  onTimezoneChange: (timezone: string) => void;
  selectedDate: string;
  selectedTime: string;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
  error?: string;
}

function formatDayLabel(iso: string): { weekday: string; day: string; month: string } {
  const date = new Date(`${iso}T00:00:00Z`);
  return {
    weekday: date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
    day: date.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'UTC' }),
    month: date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
  };
}

function AvailabilityPickerImpl({
  days,
  timezone,
  onTimezoneChange,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  error,
}: AvailabilityPickerProps) {
  const selectedDay = useMemo(
    () => days.find((day) => day.date === selectedDate),
    [days, selectedDate],
  );

  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
          Availability
        </h2>

        <div className="field-group">
          <label className="field-label" htmlFor="booking-timezone">
            Timezone
          </label>
          <select
            id="booking-timezone"
            className="field-select"
            value={timezone}
            onChange={(e) => onTimezoneChange(e.target.value)}
            required
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        {days.length === 0 ? (
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
            No available slots found in the next two weeks. Please check back soon.
          </p>
        ) : (
          <>
            <div className="field-group">
              <span className="field-label" id="booking-date-label">
                Date
              </span>
              <div
                role="group"
                aria-labelledby="booking-date-label"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
              >
                {days.map((day) => {
                  const { weekday, day: dayNumber, month } = formatDayLabel(day.date);
                  const selected = day.date === selectedDate;
                  return (
                    <button
                      key={day.date}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onSelectDate(day.date)}
                      className="availability-date-button"
                      data-selected={selected || undefined}
                    >
                      <span style={{ font: 'var(--text-caption)' }}>{weekday}</span>
                      <span style={{ font: 'var(--text-body-md-medium)' }}>{dayNumber}</span>
                      <span style={{ font: 'var(--text-caption)' }}>{month}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedDay ? (
              <div className="field-group">
                <span className="field-label" id="booking-time-label">
                  Time
                </span>
                <div
                  role="group"
                  aria-labelledby="booking-time-label"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
                >
                  {selectedDay.slots.map((slot) => {
                    const selected = slot.time === selectedTime;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onSelectTime(slot.time)}
                        className="availability-time-button"
                        data-selected={selected || undefined}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
                Choose a date to see available times.
              </p>
            )}
          </>
        )}

        {error ? (
          <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
            {error}
          </p>
        ) : null}
      </div>
    </DsCard>
  );
}

export const AvailabilityPicker = memo(AvailabilityPickerImpl);
