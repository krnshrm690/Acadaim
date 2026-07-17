import { pick, seededRandom, TUTORS } from '../../tutors/data';

/** Sprint 1.6 — mock, read-only notification panel. No real notifications are sent. */

export type NotificationType = 'lesson_reminder' | 'booking_confirmed' | 'tutor_reply' | 'system';

export interface DashboardNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

const SEED = 71_920_003;

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getNotifications(): DashboardNotification[] {
  const rand = seededRandom(SEED);
  const tutorA = pick(rand, TUTORS);
  const tutorB = pick(rand, TUTORS);

  return [
    {
      id: 'notif-1',
      type: 'lesson_reminder',
      title: 'Upcoming lesson reminder',
      description: `Your lesson with ${tutorA.name} starts soon. Make sure you're ready.`,
      timestamp: hoursAgo(2),
      read: false,
    },
    {
      id: 'notif-2',
      type: 'booking_confirmed',
      title: 'Booking confirmed',
      description: `Your trial lesson with ${tutorA.name} has been confirmed.`,
      timestamp: hoursAgo(20),
      read: false,
    },
    {
      id: 'notif-3',
      type: 'tutor_reply',
      title: 'Tutor replied',
      description: `${tutorB.name} sent you a welcome message ahead of your first lesson.`,
      timestamp: hoursAgo(48),
      read: true,
    },
    {
      id: 'notif-4',
      type: 'system',
      title: 'System update',
      description: 'Acadaim now supports weekly recurring lesson requests.',
      timestamp: hoursAgo(96),
      read: true,
    },
  ];
}
