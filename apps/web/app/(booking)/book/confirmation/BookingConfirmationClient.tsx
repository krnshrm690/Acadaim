'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  DsAvatar,
  DsButton,
  DsCard,
  DsEmptyState,
  DsIcon,
  DsStepper,
} from '@acadaim/design-system';
import { getTutorProfile, type TutorProfile } from '../../../tutors/[id]/profileData';
import { formatSlotDate, formatSlotTime } from '../_lib/format';
import type { ConfirmedBooking } from '../_lib/bookingSchema';
import { readConfirmedBooking } from '../_lib/bookingStorage';

const STEPS = ['Book', 'Review', 'Confirm'];

const LESSON_TYPE_LABELS: Record<ConfirmedBooking['lessonType'], string> = {
  trial: 'Trial Lesson',
  regular: 'Regular Lesson',
};

const NEXT_STEPS = [
  'Your tutor will confirm the final details and may reach out with a welcome message.',
  'Add this lesson to your personal calendar so you don’t miss it.',
  'Prepare any materials related to the goals you shared in your booking.',
];

export function BookingConfirmationClient() {
  const [booking, setBooking] = useState<ConfirmedBooking | null | undefined>(undefined);
  const [profile, setProfile] = useState<TutorProfile | undefined>(undefined);

  useEffect(() => {
    const confirmed = readConfirmedBooking();
    setBooking(confirmed);
    setProfile(confirmed ? getTutorProfile(confirmed.tutorId) : undefined);
  }, []);

  if (booking === undefined) {
    return null;
  }

  if (!booking || !profile) {
    return (
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <DsEmptyState
          icon={<DsIcon name="calendar" size={24} />}
          title="No recent booking found"
          description="Start a new booking by choosing a tutor first."
          action={
            <Link href="/tutors" style={{ textDecoration: 'none' }}>
              <DsButton variant="accent">Browse tutors</DsButton>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div
      className="wrap"
      style={{ paddingTop: 48, paddingBottom: 96, maxWidth: 720, margin: '0 auto' }}
    >
      <div aria-hidden="true">
        <DsStepper steps={STEPS} current={2} />
      </div>
      <p className="sr-only-label">Step 3 of 3: Booking confirmed</p>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          margin: '32px 0',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: 'inline-flex',
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'var(--bg-accent-subtle)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <DsIcon name="circle-check" size={28} color="var(--color-success)" />
        </span>
        <h1
          style={{
            font: 'var(--text-display-4)',
            color: 'var(--text-primary)',
            margin: 0,
            textAlign: 'center',
          }}
        >
          Booking confirmed!
        </h1>
        <p
          style={{
            font: 'var(--text-body-lg)',
            color: 'var(--text-secondary)',
            margin: 0,
            textAlign: 'center',
          }}
        >
          Booking ID <strong style={{ color: 'var(--text-primary)' }}>{booking.bookingId}</strong>
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <DsCard>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
            <DsAvatar name={profile.name} size={56} />
            <div>
              <div style={{ font: 'var(--text-h3)', color: 'var(--text-primary)' }}>
                {profile.name}
              </div>
              <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                {LESSON_TYPE_LABELS[booking.lessonType]} · {booking.subject} ·{' '}
                {booking.durationMinutes} min
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: 16,
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-card)',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                display: 'inline-flex',
                width: 40,
                height: 40,
                borderRadius: 'var(--radius-input)',
                background: 'var(--bg-page)',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <DsIcon name="calendar" size={20} color="var(--brand-secondary)" />
            </span>
            <div>
              <div style={{ font: 'var(--text-body-md-medium)', color: 'var(--text-primary)' }}>
                {formatSlotDate(booking.selectedDate)}
              </div>
              <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                {formatSlotTime(booking.selectedTime)} · {booking.timezone}
              </div>
            </div>
          </div>
        </DsCard>

        <DsCard>
          <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: '0 0 12px' }}>
            Next steps
          </h2>
          <ul
            style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}
          >
            {NEXT_STEPS.map((step) => (
              <li
                key={step}
                style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}
              >
                {step}
              </li>
            ))}
          </ul>
        </DsCard>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/dashboard" style={{ textDecoration: 'none', flex: 1 }}>
            <DsButton variant="outline" size="lg" fullWidth>
              Go to Dashboard
            </DsButton>
          </Link>
          <Link href="/tutors" style={{ textDecoration: 'none', flex: 1 }}>
            <DsButton variant="accent" size="lg" fullWidth>
              Browse More Tutors
            </DsButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
