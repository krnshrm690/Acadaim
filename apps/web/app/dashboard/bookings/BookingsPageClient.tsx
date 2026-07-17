'use client';

import { useMemo } from 'react';
import { DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import {
  getDashboardBookings,
  type BookingStatus,
  type DashboardBooking,
} from '../_lib/bookingsData';
import { BookingCard } from '../BookingCard';

interface BookingGroup {
  key: BookingStatus;
  title: string;
  emptyTitle: string;
  emptyDescription: string;
}

const GROUPS: BookingGroup[] = [
  {
    key: 'upcoming',
    title: 'Upcoming',
    emptyTitle: 'No upcoming bookings',
    emptyDescription: 'Book a trial lesson with a tutor to see it here.',
  },
  {
    key: 'completed',
    title: 'Completed',
    emptyTitle: 'No completed lessons yet',
    emptyDescription: 'Lessons you finish will show up here.',
  },
  {
    key: 'cancelled',
    title: 'Cancelled',
    emptyTitle: 'No cancelled bookings',
    emptyDescription: "You haven't cancelled any lessons.",
  },
];

function sortKey(booking: DashboardBooking): string {
  return `${booking.date}T${booking.time}`;
}

function groupBookings(bookings: DashboardBooking[]): Record<BookingStatus, DashboardBooking[]> {
  const upcoming = bookings
    .filter((b) => b.status === 'upcoming')
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const completed = bookings
    .filter((b) => b.status === 'completed')
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
  const cancelled = bookings
    .filter((b) => b.status === 'cancelled')
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

  return { upcoming, completed, cancelled };
}

export function BookingsPageClient() {
  const bookings = useMemo(() => getDashboardBookings(), []);
  const grouped = useMemo(() => groupBookings(bookings), [bookings]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          My Bookings
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Track your upcoming, completed, and cancelled lessons.
        </p>
      </div>

      {GROUPS.map((group) => {
        const bookingsInGroup = grouped[group.key];
        return (
          <section
            key={group.key}
            aria-labelledby={`bookings-${group.key}-heading`}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            <h2
              id={`bookings-${group.key}-heading`}
              style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
            >
              {group.title} ({bookingsInGroup.length})
            </h2>

            {bookingsInGroup.length === 0 ? (
              <DsCard>
                <DsEmptyState
                  icon={<DsIcon name="calendar" size={24} />}
                  title={group.emptyTitle}
                  description={group.emptyDescription}
                />
              </DsCard>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {bookingsInGroup.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
