import type { CommandPaletteGroup } from '@acadaim/design-system';
import { TUTORS } from '../../tutors/data';
import { getDashboardBookings } from './bookingsData';
import { getNotifications } from './notifications';

/**
 * Sprint 1.7 — extracted from the old GlobalSearch.tsx so the search-group
 * building logic can be shared with the generalized DashboardShell without
 * duplicating it in a Tutor-specific equivalent.
 */
export function buildStudentSearchGroups(router: {
  push: (href: string) => void;
}): CommandPaletteGroup[] {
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
}
