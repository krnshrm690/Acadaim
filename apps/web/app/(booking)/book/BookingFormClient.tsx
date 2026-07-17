'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { DsButton, DsEmptyState, DsIcon, DsStepper } from '@acadaim/design-system';
import { getTutorProfile } from '../../tutors/[id]/profileData';
import { AvailabilityPicker } from './AvailabilityPicker';
import { getAvailableDays, TIMEZONES } from './_lib/availability';
import {
  BookingFormSchema,
  type BookingFormValues,
  type Duration,
  type LessonType,
  type WeeklyFrequency,
} from './_lib/bookingSchema';
import { readDraft, writeDraft } from './_lib/bookingStorage';
import { LessonDetailsFields } from './LessonDetailsFields';
import { PreferencesFields } from './PreferencesFields';
import { SchedulingFields } from './SchedulingFields';
import { TutorSummaryCard } from './TutorSummaryCard';

const STEPS = ['Book', 'Review', 'Confirm'];

type FieldErrors = Partial<Record<keyof BookingFormValues, string>>;

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function BookingFormClient({ initialTutorId }: { initialTutorId?: string }) {
  const router = useRouter();

  const [tutorId, setTutorId] = useState<string | undefined>(initialTutorId);
  const [subject, setSubject] = useState('');
  const [lessonType, setLessonType] = useState<LessonType>('trial');
  const [durationMinutes, setDurationMinutes] = useState<Duration>(30);
  const [timezone, setTimezone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('');
  const [learningGoals, setLearningGoals] = useState('');
  const [notes, setNotes] = useState('');
  const [weeklyFrequency, setWeeklyFrequency] = useState<WeeklyFrequency>('once');
  const [preferredStartDate, setPreferredStartDate] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [hydrated, setHydrated] = useState(false);

  // Resume an in-progress draft on mount — from the URL's tutorId if present,
  // otherwise from whatever tutor a previously-saved draft belongs to. This
  // runs once; subsequent edits are captured by the auto-save effect below.
  useEffect(() => {
    const draft = readDraft();
    const effectiveTutorId = initialTutorId ?? draft?.tutorId;
    setTutorId(effectiveTutorId);

    if (!effectiveTutorId) {
      setHydrated(true);
      return;
    }

    const matchingDraft = draft && draft.tutorId === effectiveTutorId ? draft : null;
    const profile = getTutorProfile(effectiveTutorId);
    const detectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const defaultTimezone = (TIMEZONES as readonly string[]).includes(detectedTimezone)
      ? detectedTimezone
      : 'UTC';

    setSubject(matchingDraft?.subject ?? profile?.subjects[0] ?? '');
    setLessonType(matchingDraft?.lessonType ?? 'trial');
    setDurationMinutes(matchingDraft?.durationMinutes ?? 30);
    setTimezone(matchingDraft?.timezone ?? defaultTimezone);
    setPreferredLanguage(matchingDraft?.preferredLanguage ?? '');
    setLearningGoals(matchingDraft?.learningGoals ?? '');
    setNotes(matchingDraft?.notes ?? '');
    setWeeklyFrequency(matchingDraft?.weeklyFrequency ?? 'once');
    setPreferredStartDate(matchingDraft?.preferredStartDate ?? '');
    setSelectedDate(matchingDraft?.selectedDate ?? '');
    setSelectedTime(matchingDraft?.selectedTime ?? '');
    setHydrated(true);
    // Only ever re-run if the tutor changes (e.g. a fresh CTA click while
    // this page is already mounted) — not on every field edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTutorId]);

  const profile = useMemo(() => (tutorId ? getTutorProfile(tutorId) : undefined), [tutorId]);
  const availableDays = useMemo(() => (profile ? getAvailableDays(profile) : []), [profile]);

  // Auto-save so the form survives a refresh mid-fill, not just once submitted.
  useEffect(() => {
    if (!hydrated || !tutorId) return;
    writeDraft({
      tutorId,
      subject,
      lessonType,
      durationMinutes,
      timezone,
      preferredLanguage,
      learningGoals,
      notes,
      weeklyFrequency,
      preferredStartDate,
      selectedDate,
      selectedTime,
    });
  }, [
    hydrated,
    tutorId,
    subject,
    lessonType,
    durationMinutes,
    timezone,
    preferredLanguage,
    learningGoals,
    notes,
    weeklyFrequency,
    preferredStartDate,
    selectedDate,
    selectedTime,
  ]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!tutorId) return;

      const values = {
        tutorId,
        subject,
        lessonType,
        durationMinutes,
        timezone,
        preferredLanguage,
        learningGoals,
        notes,
        weeklyFrequency,
        preferredStartDate,
        selectedDate,
        selectedTime,
      };

      const parsed = BookingFormSchema.safeParse(values);
      if (!parsed.success) {
        const errors = parsed.error.flatten().fieldErrors;
        setFieldErrors(
          Object.fromEntries(
            Object.entries(errors).map(([key, messages]) => [key, messages?.[0]]),
          ) as FieldErrors,
        );
        return;
      }

      setFieldErrors({});
      writeDraft(parsed.data);
      router.push('/book/review');
    },
    [
      tutorId,
      subject,
      lessonType,
      durationMinutes,
      timezone,
      preferredLanguage,
      learningGoals,
      notes,
      weeklyFrequency,
      preferredStartDate,
      selectedDate,
      selectedTime,
      router,
    ],
  );

  if (hydrated && (!tutorId || !profile)) {
    return (
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <DsEmptyState
          icon={<DsIcon name="calendar" size={24} />}
          title="Select a tutor to start booking"
          description="Choose a tutor from Find a Tutor, then use their Book Trial Lesson button to start here."
          action={
            <Link href="/tutors" style={{ textDecoration: 'none' }}>
              <DsButton variant="accent">Browse tutors</DsButton>
            </Link>
          }
        />
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
      <div style={{ maxWidth: 640, marginBottom: 32 }}>
        <div aria-hidden="true">
          <DsStepper steps={STEPS} current={0} />
        </div>
        <p className="sr-only-label">Step 1 of 3: Booking details</p>
        <h1
          style={{
            font: 'var(--text-display-4)',
            color: 'var(--text-primary)',
            margin: '24px 0 8px',
          }}
        >
          Book a lesson with {profile.name}
        </h1>
        <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', margin: 0 }}>
          Tell us what you&apos;re looking for and pick a time that works for you.
        </p>
      </div>

      <div className="profile-layout">
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}
        >
          <LessonDetailsFields
            subjects={profile.subjects}
            subject={subject}
            onSubjectChange={setSubject}
            subjectError={fieldErrors.subject}
            lessonType={lessonType}
            onLessonTypeChange={setLessonType}
            durationMinutes={durationMinutes}
            onDurationChange={setDurationMinutes}
          />

          <AvailabilityPicker
            days={availableDays}
            timezone={timezone}
            onTimezoneChange={setTimezone}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSelectDate={setSelectedDate}
            onSelectTime={setSelectedTime}
            error={fieldErrors.selectedDate ?? fieldErrors.selectedTime}
          />

          <SchedulingFields
            weeklyFrequency={weeklyFrequency}
            onWeeklyFrequencyChange={setWeeklyFrequency}
            preferredStartDate={preferredStartDate}
            onPreferredStartDateChange={setPreferredStartDate}
            preferredStartDateError={fieldErrors.preferredStartDate}
            minDate={todayIsoDate()}
          />

          <PreferencesFields
            preferredLanguage={preferredLanguage}
            onPreferredLanguageChange={setPreferredLanguage}
            preferredLanguageError={fieldErrors.preferredLanguage}
            learningGoals={learningGoals}
            onLearningGoalsChange={setLearningGoals}
            learningGoalsError={fieldErrors.learningGoals}
            notes={notes}
            onNotesChange={setNotes}
            notesError={fieldErrors.notes}
          />

          <DsButton type="submit" variant="accent" size="lg" fullWidth>
            Continue to Review
          </DsButton>
        </form>

        <TutorSummaryCard profile={profile} />
      </div>
    </div>
  );
}
