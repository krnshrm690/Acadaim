'use client';

import { memo, type CSSProperties } from 'react';
import { DsCard } from '@acadaim/design-system';
import { formatSlotTime } from '../(booking)/book/_lib/format';
import type { ScheduledLesson } from './_lib/schedule';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getCurrentWeekDates(): string[] {
  const now = new Date();
  const day = now.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return date.toISOString().slice(0, 10);
  });
}

/** Weekly calendar layout — mock only, no real calendar integration. */
function WeeklyCalendarImpl({ lessons }: { lessons: ScheduledLesson[] }) {
  const weekDates = getCurrentWeekDates();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section aria-labelledby="weekly-calendar-heading">
      <h2
        id="weekly-calendar-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        This week
      </h2>
      <div
        className="grid-auto"
        style={
          { '--grid-cols': 7, '--grid-cols-tablet': 4, '--grid-cols-mobile': 2 } as CSSProperties
        }
      >
        {weekDates.map((date, index) => {
          const dayLessons = lessons
            .filter((lesson) => lesson.date === date)
            .sort((a, b) => a.time.localeCompare(b.time));
          const isToday = date === today;

          return (
            <DsCard
              key={date}
              style={isToday ? { borderColor: 'var(--brand-secondary)' } : undefined}
            >
              <div
                style={{
                  font: 'var(--text-caption)',
                  color: isToday ? 'var(--brand-secondary)' : 'var(--text-secondary)',
                  marginBottom: 8,
                }}
              >
                {DAY_LABELS[index]}{' '}
                {new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  timeZone: 'UTC',
                })}
              </div>

              {dayLessons.length === 0 ? (
                <p style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)', margin: 0 }}>
                  No lessons
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {dayLessons.map((lesson) => (
                    <div key={lesson.id}>
                      <div style={{ font: 'var(--text-caption)', color: 'var(--text-primary)' }}>
                        {formatSlotTime(lesson.time)}
                      </div>
                      <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                        {lesson.subject}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </DsCard>
          );
        })}
      </div>
    </section>
  );
}

export const WeeklyCalendar = memo(WeeklyCalendarImpl);
