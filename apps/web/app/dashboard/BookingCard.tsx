'use client';

import Link from 'next/link';
import { memo } from 'react';
import {
  DsAvatar,
  DsBadge,
  DsButton,
  DsCard,
  DsIcon,
  type BadgeTone,
} from '@acadaim/design-system';
import { formatSlotDate, formatSlotTime } from '../(booking)/book/_lib/format';
import type { DashboardBooking } from './_lib/bookingsData';

const STATUS_TONE: Record<DashboardBooking['status'], BadgeTone> = {
  upcoming: 'accent',
  completed: 'success',
  cancelled: 'neutral',
};

const STATUS_LABEL: Record<DashboardBooking['status'], string> = {
  upcoming: 'Upcoming',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

const LESSON_TYPE_LABEL: Record<DashboardBooking['lessonType'], string> = {
  trial: 'Trial Lesson',
  regular: 'Regular Lesson',
};

function BookingCardImpl({ booking }: { booking: DashboardBooking }) {
  return (
    <DsCard>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <DsAvatar name={booking.tutorName} size={44} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                {booking.subject} with {booking.tutorName}
              </h3>
              <DsBadge tone={STATUS_TONE[booking.status]}>{STATUS_LABEL[booking.status]}</DsBadge>
            </div>
            <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
              {formatSlotDate(booking.date)} · {formatSlotTime(booking.time)} · {booking.timezone}
            </div>
            <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
              {LESSON_TYPE_LABEL[booking.lessonType]} · {booking.durationMinutes} min
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Link
            href={`/tutors/${booking.tutorId}`}
            style={{ textDecoration: 'none' }}
            aria-label={`View ${booking.tutorName}'s profile`}
          >
            <DsButton variant="outline" size="sm">
              View
            </DsButton>
          </Link>
          <DsButton variant="outline" size="sm" disabled>
            Reschedule
          </DsButton>
          <DsButton variant="outline" size="sm" disabled>
            Cancel
          </DsButton>
          <DsButton variant="accent" size="sm" disabled icon={<DsIcon name="video" size={16} />}>
            Join Lesson
          </DsButton>
        </div>
      </div>
    </DsCard>
  );
}

export const BookingCard = memo(BookingCardImpl);
