'use client';

import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { DsButton, DsCard, DsInput } from '@acadaim/design-system';
import { AuthAlert } from '../../(auth)/AuthAlert';
import { LANGUAGES, SUBJECTS } from '../../tutors/data';
import { AvailabilityEditor } from '../AvailabilityEditor';
import {
  buildDefaultProfile,
  readTutorProfile,
  TutorProfileSchema,
  writeTutorProfile,
  type TutorProfile,
} from '../_lib/tutorProfile';

type FieldErrors = Partial<Record<keyof TutorProfile, string>>;

const checkboxGridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  gap: 8,
};

export function TutorProfilePageClient() {
  const [form, setForm] = useState<TutorProfile | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const defaults = buildDefaultProfile();
    const stored = readTutorProfile();
    setForm({ ...defaults, ...stored });
  }, []);

  function update<K extends keyof TutorProfile>(key: K, value: TutorProfile[K]) {
    setForm((current) => (current ? { ...current, [key]: value } : current));
    setSaved(false);
  }

  function toggleListValue(key: 'subjects' | 'languages', value: string) {
    setForm((current) => {
      if (!current) return current;
      const list = current[key];
      const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      return { ...current, [key]: next };
    });
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;

    const parsed = TutorProfileSchema.safeParse(form);
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      setFieldErrors(
        Object.fromEntries(
          Object.entries(errors).map(([key, messages]) => [key, messages?.[0]]),
        ) as FieldErrors,
      );
      setSaved(false);
      return;
    }

    setFieldErrors({});
    writeTutorProfile(parsed.data);
    setSaved(true);
  }

  if (!form) return null;

  return (
    <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 48 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Profile
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Tell students about your teaching so they know what to expect.
        </p>
      </div>

      {saved ? <AuthAlert tone="success">Profile saved.</AuthAlert> : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
      >
        <DsCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <DsInput
              label="Headline"
              aria-label="Headline"
              value={form.headline}
              onChange={(e) => update('headline', e.target.value)}
              error={fieldErrors.headline}
              required
            />

            <div className="field-group">
              <label className="field-label" htmlFor="profile-biography">
                Biography
              </label>
              <textarea
                id="profile-biography"
                className="field-input"
                style={{ height: 120, padding: 'var(--space-3)', resize: 'vertical' }}
                value={form.biography}
                onChange={(e) => update('biography', e.target.value)}
                placeholder="Tell students about yourself."
                aria-invalid={fieldErrors.biography ? 'true' : undefined}
              />
              {fieldErrors.biography ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.biography}
                </p>
              ) : null}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="profile-philosophy">
                Teaching philosophy
              </label>
              <textarea
                id="profile-philosophy"
                className="field-input"
                style={{ height: 120, padding: 'var(--space-3)', resize: 'vertical' }}
                value={form.teachingPhilosophy}
                onChange={(e) => update('teachingPhilosophy', e.target.value)}
                placeholder="How do you approach teaching?"
                aria-invalid={fieldErrors.teachingPhilosophy ? 'true' : undefined}
              />
              {fieldErrors.teachingPhilosophy ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.teachingPhilosophy}
                </p>
              ) : null}
            </div>

            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend className="field-label" style={{ padding: 0, marginBottom: 8 }}>
                Subjects
              </legend>
              {fieldErrors.subjects ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: '0 0 8px' }}>
                  {fieldErrors.subjects}
                </p>
              ) : null}
              <div style={checkboxGridStyle}>
                {SUBJECTS.map((subject) => (
                  <label key={subject} className="field-checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.subjects.includes(subject)}
                      onChange={() => toggleListValue('subjects', subject)}
                    />
                    {subject}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
              <legend className="field-label" style={{ padding: 0, marginBottom: 8 }}>
                Languages
              </legend>
              {fieldErrors.languages ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: '0 0 8px' }}>
                  {fieldErrors.languages}
                </p>
              ) : null}
              <div style={checkboxGridStyle}>
                {LANGUAGES.map((language) => (
                  <label key={language} className="field-checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.languages.includes(language)}
                      onChange={() => toggleListValue('languages', language)}
                    />
                    {language}
                  </label>
                ))}
              </div>
            </fieldset>

            <DsInput
              label="Years of experience"
              aria-label="Years of experience"
              type="number"
              value={String(form.experienceYears)}
              onChange={(e) => update('experienceYears', Number(e.target.value))}
              error={fieldErrors.experienceYears}
            />

            <DsInput
              label="Education"
              aria-label="Education"
              value={form.education}
              onChange={(e) => update('education', e.target.value)}
              error={fieldErrors.education}
              placeholder="e.g. BSc Mathematics, University of Toronto"
            />

            <div className="field-group">
              <label className="field-label" htmlFor="profile-certifications">
                Certifications
              </label>
              <textarea
                id="profile-certifications"
                className="field-input"
                style={{ height: 80, padding: 'var(--space-3)', resize: 'vertical' }}
                value={form.certifications}
                onChange={(e) => update('certifications', e.target.value)}
                placeholder="e.g. IB Certified, TEFL"
                aria-invalid={fieldErrors.certifications ? 'true' : undefined}
              />
              {fieldErrors.certifications ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.certifications}
                </p>
              ) : null}
            </div>

            <DsInput
              label="Hourly rate (USD)"
              aria-label="Hourly rate in US dollars"
              type="number"
              value={String(form.hourlyRate)}
              onChange={(e) => update('hourlyRate', Number(e.target.value))}
              error={fieldErrors.hourlyRate}
            />

            <DsInput
              label="Typical response time (hours)"
              aria-label="Typical response time in hours"
              type="number"
              value={String(form.responseTimeHours)}
              onChange={(e) => update('responseTimeHours', Number(e.target.value))}
              error={fieldErrors.responseTimeHours}
            />

            <DsInput
              label="Availability summary"
              aria-label="Availability summary"
              value={form.availabilitySummary}
              onChange={(e) => update('availabilitySummary', e.target.value)}
              error={fieldErrors.availabilitySummary}
              placeholder="e.g. Weekday evenings and weekends"
            />
          </div>
        </DsCard>

        <DsButton type="submit" variant="accent" size="lg">
          Save changes
        </DsButton>
      </form>

      <AvailabilityEditor />
    </div>
  );
}
