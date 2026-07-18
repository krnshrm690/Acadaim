import type { TimelineEntry } from '@/components/dashboard/ActivityTimeline';
import { pick, seededRandom } from '../../tutors/data';
import { TUTOR_STUDENTS } from './students';

/** Sprint 1.7 — "Recent student activity" feed on the Tutor Dashboard home. */

const SEED = 63_507_812;

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getStudentActivity(): TimelineEntry[] {
  const rand = seededRandom(SEED);
  const studentA = pick(rand, TUTOR_STUDENTS);
  const studentB = pick(rand, TUTOR_STUDENTS);
  const studentC = pick(rand, TUTOR_STUDENTS);

  return [
    {
      id: 'tutor-activity-1',
      icon: 'calendar-check',
      title: `${studentA.name} completed a lesson`,
      timestamp: hoursAgo(5),
    },
    {
      id: 'tutor-activity-2',
      icon: 'star',
      title: `${studentB.name} left a review`,
      timestamp: hoursAgo(22),
    },
    {
      id: 'tutor-activity-3',
      icon: 'calendar-plus',
      title: `${studentC.name} booked a new lesson`,
      timestamp: hoursAgo(38),
    },
    {
      id: 'tutor-activity-4',
      icon: 'trending-up',
      title: `${studentA.name} made progress on their learning plan`,
      timestamp: hoursAgo(60),
    },
  ];
}
