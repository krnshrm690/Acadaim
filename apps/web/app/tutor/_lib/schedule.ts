import { pick, seededRandom } from '../../tutors/data';
import { TUTOR_STUDENTS } from './students';

/**
 * Sprint 1.7 — mock weekly schedule for the Tutor Dashboard. Mirrors the
 * seeded-mock approach used for student bookings (../../dashboard/_lib/
 * bookingsData.ts), just from the tutor's side of the same lesson.
 */

export type LessonStatus = 'upcoming' | 'completed' | 'cancelled';

export interface ScheduledLesson {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  date: string;
  time: string;
  durationMinutes: 30 | 60 | 90;
  timezone: string;
  status: LessonStatus;
}

const SEED = 55_310_009;
const TIMES = ['09:00', '10:30', '13:00', '15:00', '17:30', '19:00'];
const DURATIONS = [30, 60, 90] as const;

function isoDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function buildLesson(
  rand: () => number,
  index: number,
  status: LessonStatus,
  dayOffset: number,
): ScheduledLesson {
  const student = pick(rand, TUTOR_STUDENTS);
  const subject = pick(rand, student.subjects);
  return {
    id: `lesson-${index}`,
    studentId: student.id,
    studentName: student.name,
    subject,
    date: isoDateOffset(dayOffset),
    time: pick(rand, TIMES),
    durationMinutes: pick(rand, DURATIONS),
    timezone: 'UTC',
    status,
  };
}

function buildSchedule(): ScheduledLesson[] {
  const rand = seededRandom(SEED);
  const lessons: ScheduledLesson[] = [];

  [0, 0, 1, 2, 4, 6, 9, 13].forEach((offset, i) => {
    lessons.push(buildLesson(rand, i + 1, 'upcoming', offset));
  });

  [-2, -6, -11, -18, -27].forEach((offset, i) => {
    lessons.push(buildLesson(rand, i + 9, 'completed', offset));
  });

  [-3, 8].forEach((offset, i) => {
    lessons.push(buildLesson(rand, i + 14, 'cancelled', offset));
  });

  return lessons;
}

export const TUTOR_SCHEDULE: ScheduledLesson[] = buildSchedule();

function sortKey(lesson: ScheduledLesson): string {
  return `${lesson.date}T${lesson.time}`;
}

export function getSchedule(): ScheduledLesson[] {
  return TUTOR_SCHEDULE;
}

export function getTodaysLessons(lessons: ScheduledLesson[] = TUTOR_SCHEDULE): ScheduledLesson[] {
  const today = isoDateOffset(0);
  return lessons.filter((lesson) => lesson.date === today).sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}

export function getUpcomingLessons(
  lessons: ScheduledLesson[] = TUTOR_SCHEDULE,
): ScheduledLesson[] {
  return lessons
    .filter((lesson) => lesson.status === 'upcoming')
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}
