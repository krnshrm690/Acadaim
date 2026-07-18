import type { DashboardNotification } from '@/components/dashboard/notifications';
import { pick, seededRandom } from '../../tutors/data';
import { TUTOR_STUDENTS } from './students';

/** Sprint 1.7 — mock, read-only notification panel for the Tutor Dashboard. */

export type TutorNotificationType =
  | 'new_booking'
  | 'cancellation'
  | 'review_received'
  | 'lesson_reminder';

const ICONS: Record<TutorNotificationType, string> = {
  new_booking: 'calendar-plus',
  cancellation: 'calendar-x',
  review_received: 'star',
  lesson_reminder: 'clock',
};

export interface TutorNotification extends DashboardNotification {
  type: TutorNotificationType;
}

const SEED = 90_112_640;

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getNotifications(): TutorNotification[] {
  const rand = seededRandom(SEED);
  const studentA = pick(rand, TUTOR_STUDENTS);
  const studentB = pick(rand, TUTOR_STUDENTS);

  return [
    {
      id: 'tutor-notif-1',
      type: 'new_booking',
      icon: ICONS.new_booking,
      title: 'New booking',
      description: `${studentA.name} booked a new lesson with you.`,
      timestamp: hoursAgo(3),
      read: false,
    },
    {
      id: 'tutor-notif-2',
      type: 'lesson_reminder',
      icon: ICONS.lesson_reminder,
      title: 'Upcoming lesson reminder',
      description: `Your lesson with ${studentB.name} starts soon.`,
      timestamp: hoursAgo(14),
      read: false,
    },
    {
      id: 'tutor-notif-3',
      type: 'review_received',
      icon: ICONS.review_received,
      title: 'New review received',
      description: `${studentA.name} left you a review.`,
      timestamp: hoursAgo(30),
      read: true,
    },
    {
      id: 'tutor-notif-4',
      type: 'cancellation',
      icon: ICONS.cancellation,
      title: 'Student cancellation',
      description: `${studentB.name} cancelled an upcoming lesson.`,
      timestamp: hoursAgo(72),
      read: true,
    },
  ];
}
