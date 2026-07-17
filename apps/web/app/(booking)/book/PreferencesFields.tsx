'use client';

import { memo } from 'react';
import { DsCard, DsInput } from '@acadaim/design-system';

export interface PreferencesFieldsProps {
  preferredLanguage: string;
  onPreferredLanguageChange: (value: string) => void;
  preferredLanguageError?: string;
  learningGoals: string;
  onLearningGoalsChange: (value: string) => void;
  learningGoalsError?: string;
  notes: string;
  onNotesChange: (value: string) => void;
  notesError?: string;
}

function PreferencesFieldsImpl({
  preferredLanguage,
  onPreferredLanguageChange,
  preferredLanguageError,
  learningGoals,
  onLearningGoalsChange,
  learningGoalsError,
  notes,
  onNotesChange,
  notesError,
}: PreferencesFieldsProps) {
  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
          Your preferences
        </h2>

        <DsInput
          label="Preferred language"
          aria-label="Preferred language"
          value={preferredLanguage}
          onChange={(e) => onPreferredLanguageChange(e.target.value)}
          error={preferredLanguageError}
          placeholder="e.g. English"
          required
        />

        <DsInput
          label="Learning goals"
          aria-label="Learning goals"
          value={learningGoals}
          onChange={(e) => onLearningGoalsChange(e.target.value)}
          error={learningGoalsError}
          placeholder="What do you want to achieve?"
          required
        />

        <div className="field-group">
          <label className="field-label" htmlFor="booking-notes">
            Notes (optional)
          </label>
          <textarea
            id="booking-notes"
            className="field-input"
            style={{ height: 96, padding: 'var(--space-3)', resize: 'vertical' }}
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Anything else your tutor should know?"
            aria-invalid={notesError ? 'true' : undefined}
            aria-describedby={notesError ? 'booking-notes-error' : undefined}
          />
          {notesError ? (
            <p
              id="booking-notes-error"
              style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}
            >
              {notesError}
            </p>
          ) : null}
        </div>
      </div>
    </DsCard>
  );
}

export const PreferencesFields = memo(PreferencesFieldsImpl);
