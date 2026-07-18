'use client';

import { useMemo } from 'react';
import { EmptyCard } from '@/components/dashboard/EmptyCard';
import { getSchedule } from '../_lib/schedule';
import type { LessonStatus, ScheduledLesson } from '../_lib/schedule';
import { LessonCard } from '../LessonCard';
import { WeeklyCalendar } from '../WeeklyCalendar';

interface LessonGroup {
  key: LessonStatus;
  title: string;
  emptyTitle: string;
  emptyDescription: string;
}

const GROUPS: LessonGroup[] = [
  {
    key: 'upcoming',
    title: 'Upcoming',
    emptyTitle: 'No upcoming lessons',
    emptyDescription: 'New bookings from your students will show up here.',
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
    emptyTitle: 'No cancelled lessons',
    emptyDescription: "You haven't had any lessons cancelled.",
  },
];

function sortKey(lesson: ScheduledLesson): string {
  return `${lesson.date}T${lesson.time}`;
}

function groupLessons(lessons: ScheduledLesson[]): Record<LessonStatus, ScheduledLesson[]> {
  const upcoming = lessons
    .filter((l) => l.status === 'upcoming')
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const completed = lessons
    .filter((l) => l.status === 'completed')
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
  const cancelled = lessons
    .filter((l) => l.status === 'cancelled')
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));

  return { upcoming, completed, cancelled };
}

export function SchedulePageClient() {
  const lessons = useMemo(() => getSchedule(), []);
  const grouped = useMemo(() => groupLessons(lessons), [lessons]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Schedule
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Your weekly calendar and upcoming lessons.
        </p>
      </div>

      <WeeklyCalendar lessons={lessons} />

      {GROUPS.map((group) => {
        const lessonsInGroup = grouped[group.key];
        return (
          <section
            key={group.key}
            aria-labelledby={`schedule-${group.key}-heading`}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            <h2
              id={`schedule-${group.key}-heading`}
              style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
            >
              {group.title} ({lessonsInGroup.length})
            </h2>

            {lessonsInGroup.length === 0 ? (
              <EmptyCard icon="calendar" title={group.emptyTitle} description={group.emptyDescription} />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {lessonsInGroup.map((lesson) => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
