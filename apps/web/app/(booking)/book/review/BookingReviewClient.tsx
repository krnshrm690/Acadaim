'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { DsButton, DsCard, DsEmptyState, DsIcon, DsStepper } from '@acadaim/design-system';
import { getTutorProfile, type TutorProfile } from '../../../tutors/[id]/profileData';
import { formatCurrency, formatSlotDate, formatSlotTime } from '../_lib/format';
import { computePriceSummary } from '../_lib/pricing';
import type { BookingFormValues, ConfirmedBooking } from '../_lib/bookingSchema';
import {
  clearDraft,
  generateBookingId,
  readValidDraft,
  writeConfirmedBooking,
} from '../_lib/bookingStorage';

const STEPS = ['Book', 'Review', 'Confirm'];

const LESSON_TYPE_LABELS: Record<BookingFormValues['lessonType'], string> = {
  trial: 'Trial Lesson',
  regular: 'Regular Lesson',
};

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
      <dt style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{label}</dt>
      <dd
        style={{
          font: 'var(--text-body-sm-medium)',
          color: 'var(--text-primary)',
          margin: 0,
          textAlign: 'right',
        }}
      >
        {value}
      </dd>
    </div>
  );
}

export function BookingReviewClient() {
  const router = useRouter();
  const [draft, setDraft] = useState<BookingFormValues | null | undefined>(undefined);
  const [profile, setProfile] = useState<TutorProfile | undefined>(undefined);
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    const validDraft = readValidDraft();
    setDraft(validDraft);
    setProfile(validDraft ? getTutorProfile(validDraft.tutorId) : undefined);
  }, []);

  useEffect(() => {
    if (draft === null) {
      router.replace('/book');
    }
  }, [draft, router]);

  const priceSummary = useMemo(() => {
    if (!draft || !profile) return null;
    return computePriceSummary(profile.rate, draft.durationMinutes);
  }, [draft, profile]);

  if (draft === undefined || (draft && !profile)) {
    return null;
  }

  if (!draft) {
    return null;
  }

  if (!profile || !priceSummary) {
    return (
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <DsEmptyState
          icon={<DsIcon name="calendar" size={24} />}
          title="We couldn't find that booking"
          description="Start again by choosing a tutor and filling in the booking form."
          action={
            <Link href="/tutors" style={{ textDecoration: 'none' }}>
              <DsButton variant="accent">Browse tutors</DsButton>
            </Link>
          }
        />
      </div>
    );
  }

  function handleConfirm() {
    if (!draft) return;
    setIsConfirming(true);
    const confirmed: ConfirmedBooking = {
      ...draft,
      bookingId: generateBookingId(),
      createdAt: new Date().toISOString(),
    };
    writeConfirmedBooking(confirmed);
    clearDraft();
    router.push('/book/confirmation');
  }

  return (
    <div
      className="wrap"
      style={{ paddingTop: 48, paddingBottom: 96, maxWidth: 720, margin: '0 auto' }}
    >
      <div aria-hidden="true">
        <DsStepper steps={STEPS} current={1} />
      </div>
      <p className="sr-only-label">Step 2 of 3: Review your booking</p>

      <h1
        style={{
          font: 'var(--text-display-4)',
          color: 'var(--text-primary)',
          margin: '24px 0 24px',
        }}
      >
        Review your booking
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <DsCard>
          <dl style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: 0 }}>
            <SummaryRow label="Tutor" value={profile.name} />
            <SummaryRow label="Subject" value={draft.subject} />
            <SummaryRow label="Lesson type" value={LESSON_TYPE_LABELS[draft.lessonType]} />
            <SummaryRow label="Duration" value={`${draft.durationMinutes} minutes`} />
            <SummaryRow
              label="Date & time"
              value={`${formatSlotDate(draft.selectedDate)} at ${formatSlotTime(draft.selectedTime)}`}
            />
            <SummaryRow label="Timezone" value={draft.timezone} />
            <SummaryRow label="Learning goals" value={draft.learningGoals} />
            {draft.notes ? <SummaryRow label="Notes" value={draft.notes} /> : null}
          </dl>
        </DsCard>

        <DsCard>
          <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: '0 0 16px' }}>
            Price summary
          </h2>
          <dl style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: 0 }}>
            <SummaryRow label="Lesson price" value={formatCurrency(priceSummary.lessonPrice)} />
            <SummaryRow label="Service fee" value={formatCurrency(priceSummary.serviceFee)} />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 16,
                borderTop: '1px solid var(--border-default)',
                paddingTop: 12,
              }}
            >
              <dt style={{ font: 'var(--text-body-md-medium)', color: 'var(--text-primary)' }}>
                Total
              </dt>
              <dd style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                {formatCurrency(priceSummary.total)}
              </dd>
            </div>
          </dl>
        </DsCard>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <DsButton
            variant="outline"
            size="lg"
            icon={<DsIcon name="arrow-left" size={18} />}
            onClick={() => router.push('/book')}
            disabled={isConfirming}
          >
            Back
          </DsButton>
          <DsButton
            variant="accent"
            size="lg"
            onClick={handleConfirm}
            disabled={isConfirming}
            style={{ flex: 1 }}
          >
            {isConfirming ? 'Confirming…' : 'Confirm Booking'}
          </DsButton>
        </div>
      </div>
    </div>
  );
}
