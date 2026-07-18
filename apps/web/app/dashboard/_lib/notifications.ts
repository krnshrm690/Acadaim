import type { DashboardNotification } from '@/components/dashboard/notifications';
import { pick, seededRandom, TUTORS } from '../../tutors/data';

/** Sprint 1.6 — mock, read-only notification panel. No real notifications are sent. */

export type NotificationType = 'lesson_reminder' | 'booking_confirmed' | 'tutor_reply' | 'system';

/** Sprint 1.7 — icon is now carried directly on the shared DashboardNotification shape. */
const ICONS: Record<NotificationType, string> = {
  lesson_reminder: 'clock',
  booking_confirmed: 'calendar-check',
  tutor_reply: 'message-circle',
  system: 'megaphone',
};

export interface StudentNotification extends DashboardNotification {
  type: NotificationType;
}

const SEED = 71_920_003;

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getNotifications(): StudentNotification[] {
  const rand = seededRandom(SEED);
  const tutorA = pick(rand, TUTORS);
  const tutorB = pick(rand, TUTORS);

  return [
    {
      id: 'notif-1',
      type: 'lesson_reminder',
      icon: ICONS.lesson_reminder,
      title: 'Upcoming lesson reminder',
      description: `Your lesson with ${tutorA.name} starts soon. Make sure you're ready.`,
      timestamp: hoursAgo(2),
      read: false,
    },
    {
      id: 'notif-2',
      type: 'booking_confirmed',
      icon: ICONS.booking_confirmed,
      title: 'Booking confirmed',
      description: `Your trial lesson with ${tutorA.name} has been confirmed.`,
      timestamp: hoursAgo(20),
      read: false,
    },
    {
      id: 'notif-3',
      type: 'tutor_reply',
      icon: ICONS.tutor_reply,
      title: 'Tutor replied',
      description: `${tutorB.name} sent you a welcome message ahead of your first lesson.`,
      timestamp: hoursAgo(48),
      read: true,
    },
    {
      id: 'notif-4',
      type: 'system',
      icon: ICONS.system,
      title: 'System update',
      description: 'Acadaim now supports weekly recurring lesson requests.',
      timestamp: hoursAgo(96),
      read: true,
    },
  ];
}
