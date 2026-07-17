'use client';

import { memo } from 'react';
import { DsCard } from '@acadaim/design-system';
import { DURATION_OPTIONS, type Duration, type LessonType } from './_lib/bookingSchema';

const LESSON_TYPE_OPTIONS: Array<{ value: LessonType; label: string }> = [
  { value: 'trial', label: 'Trial Lesson' },
  { value: 'regular', label: 'Regular Lesson' },
];

export interface LessonDetailsFieldsProps {
  subjects: string[];
  subject: string;
  onSubjectChange: (value: string) => void;
  subjectError?: string;
  lessonType: LessonType;
  onLessonTypeChange: (value: LessonType) => void;
  durationMinutes: Duration;
  onDurationChange: (value: Duration) => void;
}

function LessonDetailsFieldsImpl({
  subjects,
  subject,
  onSubjectChange,
  subjectError,
  lessonType,
  onLessonTypeChange,
  durationMinutes,
  onDurationChange,
}: LessonDetailsFieldsProps) {
  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
          Lesson details
        </h2>

        <div className="field-group">
          <label className="field-label" htmlFor="booking-subject">
            Subject
          </label>
          <select
            id="booking-subject"
            className="field-select"
            value={subject}
            onChange={(e) => onSubjectChange(e.target.value)}
            required
            aria-invalid={subjectError ? 'true' : undefined}
            aria-describedby={subjectError ? 'booking-subject-error' : undefined}
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {subjectError ? (
            <p
              id="booking-subject-error"
              style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}
            >
              {subjectError}
            </p>
          ) : null}
        </div>

        <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend className="field-label" style={{ padding: 0, marginBottom: 8 }}>
            Lesson type
          </legend>
          <div className="field-radio-group">
            {LESSON_TYPE_OPTIONS.map((option) => (
              <label key={option.value} className="field-radio-row">
                <input
                  type="radio"
                  name="lessonType"
                  value={option.value}
                  checked={lessonType === option.value}
                  onChange={() => onLessonTypeChange(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend className="field-label" style={{ padding: 0, marginBottom: 8 }}>
            Duration
          </legend>
          <div className="field-radio-group">
            {DURATION_OPTIONS.map((minutes) => (
              <label key={minutes} className="field-radio-row">
                <input
                  type="radio"
                  name="durationMinutes"
                  value={minutes}
                  checked={durationMinutes === minutes}
                  onChange={() => onDurationChange(minutes)}
                />
                {minutes} min
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </DsCard>
  );
}

export const LessonDetailsFields = memo(LessonDetailsFieldsImpl);
