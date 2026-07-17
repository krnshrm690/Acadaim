'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState, type FormEvent } from 'react';
import { DsAvatar, DsButton, DsCard, DsInput } from '@acadaim/design-system';
import { AuthAlert } from '../../(auth)/AuthAlert';
import { TIMEZONES } from '../../(booking)/book/_lib/availability';
import { COUNTRIES } from '../../tutors/data';
import {
  buildDefaultProfile,
  EDUCATION_LEVELS,
  readStudentProfile,
  StudentProfileSchema,
  writeStudentProfile,
  type StudentProfile,
} from '../_lib/studentProfile';

type FieldErrors = Partial<Record<keyof StudentProfile, string>>;

export function ProfilePageClient() {
  const { data: session } = useSession();
  const [form, setForm] = useState<StudentProfile | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const defaults = buildDefaultProfile(session?.user.name, session?.user.email);
    const stored = readStudentProfile();
    setForm({ ...defaults, ...stored });
    // Only re-seed defaults once, the first time the session resolves — not
    // on every render, so in-progress edits aren't clobbered.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.name, session?.user.email]);

  function update<K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) {
    setForm((current) => (current ? { ...current, [key]: value } : current));
    setSaved(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;

    const parsed = StudentProfileSchema.safeParse(form);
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
    writeStudentProfile(parsed.data);
    setSaved(true);
  }

  if (!form) return null;

  return (
    <div style={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Profile
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Keep your details up to date so tutors know how to help you.
        </p>
      </div>

      {saved ? <AuthAlert tone="success">Profile saved.</AuthAlert> : null}

      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: 24 }}
      >
        <DsCard>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <DsAvatar name={form.name || 'Student'} size={72} />
            <div>
              <div style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-primary)' }}>
                Profile photo
              </div>
              <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                Photo uploads are coming soon.
              </div>
            </div>
          </div>
        </DsCard>

        <DsCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <DsInput
              label="Full name"
              aria-label="Full name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              error={fieldErrors.name}
              required
            />
            <DsInput
              label="Email"
              aria-label="Email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              error={fieldErrors.email}
              required
            />

            <div className="field-group">
              <label className="field-label" htmlFor="profile-country">
                Country
              </label>
              <select
                id="profile-country"
                className="field-select"
                value={form.country}
                onChange={(e) => update('country', e.target.value)}
                required
              >
                <option value="" disabled>
                  Choose your country
                </option>
                {COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              {fieldErrors.country ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.country}
                </p>
              ) : null}
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="profile-timezone">
                Timezone
              </label>
              <select
                id="profile-timezone"
                className="field-select"
                value={form.timezone}
                onChange={(e) => update('timezone', e.target.value)}
                required
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>

            <DsInput
              label="Preferred language"
              aria-label="Preferred language"
              value={form.preferredLanguage}
              onChange={(e) => update('preferredLanguage', e.target.value)}
              error={fieldErrors.preferredLanguage}
              required
            />

            <div className="field-group">
              <label className="field-label" htmlFor="profile-education-level">
                Education level
              </label>
              <select
                id="profile-education-level"
                className="field-select"
                value={form.educationLevel}
                onChange={(e) => update('educationLevel', e.target.value)}
                required
              >
                {EDUCATION_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="profile-learning-goals">
                Learning goals
              </label>
              <textarea
                id="profile-learning-goals"
                className="field-input"
                style={{ height: 88, padding: 'var(--space-3)', resize: 'vertical' }}
                value={form.learningGoals}
                onChange={(e) => update('learningGoals', e.target.value)}
                placeholder="What do you want to achieve?"
                aria-invalid={fieldErrors.learningGoals ? 'true' : undefined}
              />
              {fieldErrors.learningGoals ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.learningGoals}
                </p>
              ) : null}
            </div>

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
                placeholder="Tell tutors a little about yourself."
                aria-invalid={fieldErrors.biography ? 'true' : undefined}
              />
              {fieldErrors.biography ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--color-danger)', margin: 0 }}>
                  {fieldErrors.biography}
                </p>
              ) : null}
            </div>
          </div>
        </DsCard>

        <DsButton type="submit" variant="accent" size="lg">
          Save changes
        </DsButton>
      </form>
    </div>
  );
}
