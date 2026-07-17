import { pick, seededRandom, TUTORS } from '../../tutors/data';

/** Sprint 1.6 — seeded mock "recent activity" timeline. Read-only, illustrative only. */

export type ActivityType = 'booking' | 'lesson_completed' | 'favourite' | 'profile' | 'review';

export interface ActivityEntry {
  id: string;
  type: ActivityType;
  title: string;
  timestamp: string;
}

const SEED = 55_101_917;

const HOURS_AGO = [3, 26, 74, 150, 220, 340];

const TEMPLATES: Array<
  (tutorName: string, subject: string) => { type: ActivityType; title: string }
> = [
  (tutorName, subject) => ({
    type: 'booking',
    title: `Booked a trial lesson with ${tutorName} for ${subject}`,
  }),
  (tutorName, subject) => ({
    type: 'lesson_completed',
    title: `Completed a ${subject} lesson with ${tutorName}`,
  }),
  (tutorName) => ({ type: 'favourite', title: `Saved ${tutorName} to favourites` }),
  () => ({ type: 'profile', title: 'Updated your learning goals' }),
  (tutorName, subject) => ({
    type: 'review',
    title: `Left a review for ${tutorName}'s ${subject} lessons`,
  }),
];

function timestampHoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function getActivityTimeline(): ActivityEntry[] {
  const rand = seededRandom(SEED);

  return HOURS_AGO.map((hoursAgo, index) => {
    const tutor = pick(rand, TUTORS);
    const subject = pick(rand, tutor.subjects);
    const template = pick(rand, TEMPLATES);
    const { type, title } = template(tutor.name, subject);

    return {
      id: `activity-${index + 1}`,
      type,
      title,
      timestamp: timestampHoursAgo(hoursAgo),
    };
  });
}
