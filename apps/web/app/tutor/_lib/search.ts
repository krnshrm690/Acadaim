import type { CommandPaletteGroup } from '@acadaim/design-system';
import { getReviews } from './reviews';
import { getSchedule } from './schedule';
import { TUTOR_STUDENTS } from './students';

/**
 * Sprint 1.7 — tutor-side equivalent of the student dashboard's
 * ../../dashboard/_lib/search.ts: builds the groups for the shared global
 * search (Students/Lessons/Reviews instead of Tutors/Bookings/Notifications).
 */
export function buildTutorSearchGroups(router: {
  push: (href: string) => void;
}): CommandPaletteGroup[] {
  return [
    {
      label: 'Students',
      items: TUTOR_STUDENTS.map((student) => ({
        label: student.name,
        hint: student.subjects.join(', '),
        onSelect: () => router.push('/tutor/students'),
      })),
    },
    {
      label: 'Lessons',
      items: getSchedule().map((lesson) => ({
        label: `${lesson.subject} with ${lesson.studentName}`,
        hint: `${lesson.date} · ${lesson.status}`,
        onSelect: () => router.push('/tutor/schedule'),
      })),
    },
    {
      label: 'Reviews',
      items: getReviews().map((review) => ({
        label: `${review.studentName} — ${review.rating}★`,
        hint: review.comment,
        onSelect: () => router.push('/tutor/profile'),
      })),
    },
  ];
}
