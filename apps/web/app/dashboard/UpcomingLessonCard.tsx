'use client';

import Link from 'next/link';
import { memo } from 'react';
import { DsAvatar, DsButton, DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import { formatSlotDate, formatSlotTime } from '../(booking)/book/_lib/format';
import type { DashboardBooking } from './_lib/bookingsData';

function UpcomingLessonCardImpl({ booking }: { booking: DashboardBooking | null }) {
  if (!booking) {
    return (
      <DsCard>
        <DsEmptyState
          icon={<DsIcon name="calendar" size={24} />}
          title="No upcoming lessons"
          description="Book a trial lesson with a tutor to see it here."
          action={
            <Link href="/tutors" style={{ textDecoration: 'none' }}>
              <DsButton variant="accent">Browse tutors</DsButton>
            </Link>
          }
        />
      </DsCard>
    );
  }

  return (
    <DsCard>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <DsAvatar name={booking.tutorName} size={48} />
          <div>
            <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
              {booking.subject} with {booking.tutorName}
            </h2>
            <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
              {formatSlotDate(booking.date)} · {formatSlotTime(booking.time)} · {booking.timezone}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <Link href="/dashboard/bookings" style={{ textDecoration: 'none' }}>
            <DsButton variant="outline" size="sm">
              View
            </DsButton>
          </Link>
          <DsButton variant="accent" size="sm" disabled icon={<DsIcon name="video" size={16} />}>
            Join Lesson
          </DsButton>
        </div>
      </div>
    </DsCard>
  );
}

export const UpcomingLessonCard = memo(UpcomingLessonCardImpl);
