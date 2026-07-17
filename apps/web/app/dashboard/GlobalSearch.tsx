'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { DsCommandPalette, DsIcon } from '@acadaim/design-system';
import { TUTORS } from '../tutors/data';
import { getDashboardBookings } from './_lib/bookingsData';
import { getNotifications } from './_lib/notifications';

/**
 * Global mock search — Sprint 1.6. DsCommandPalette (unlike DsSelect/DsRadio)
 * already wires real keyboard support (arrow keys, Enter, Escape) via its
 * own window listener, so it's used as-is here rather than rebuilt natively.
 */
export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const groups = useMemo(() => {
    const bookings = getDashboardBookings();
    const notifications = getNotifications();

    return [
      {
        label: 'Tutors',
        items: TUTORS.map((tutor) => ({
          label: tutor.name,
          hint: tutor.subjects.join(', '),
          onSelect: () => router.push(`/tutors/${tutor.id}`),
        })),
      },
      {
        label: 'Bookings',
        items: bookings.map((booking) => ({
          label: `${booking.subject} with ${booking.tutorName}`,
          hint: `${booking.date} · ${booking.status}`,
          onSelect: () => router.push('/dashboard/bookings'),
        })),
      },
      {
        label: 'Notifications',
        items: notifications.map((notification) => ({
          label: notification.title,
          hint: notification.description,
          onSelect: () => router.push('/dashboard'),
        })),
      },
    ];
  }, [router]);

  return (
    <>
      <button
        type="button"
        className="dashboard-search-trigger"
        onClick={() => setOpen(true)}
        aria-label="Search bookings, tutors, and notifications"
      >
        <DsIcon name="search" size={18} />
        <span>Search…</span>
        <kbd>⌘K</kbd>
      </button>
      <DsCommandPalette
        open={open}
        onClose={() => setOpen(false)}
        groups={groups}
        placeholder="Search bookings, tutors, notifications…"
      />
    </>
  );
}
