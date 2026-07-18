'use client';

import Link from 'next/link';
import { memo } from 'react';
import { DsAvatar, DsBadge, DsButton, DsCard, type BadgeTone } from '@acadaim/design-system';
import { EmptyCard } from '@/components/dashboard/EmptyCard';
import { formatSlotTime } from '../(booking)/book/_lib/format';
import type { ScheduledLesson } from './_lib/schedule';

const STATUS_TONE: Record<ScheduledLesson['status'], BadgeTone> = {
  upcoming: 'accent',
  completed: 'success',
  cancelled: 'neutral',
};

const STATUS_LABEL: Record<ScheduledLesson['status'], string> = {
  upcoming: 'Upcoming',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

function TodaysScheduleImpl({ lessons }: { lessons: ScheduledLesson[] }) {
  return (
    <section aria-labelledby="todays-schedule-heading">
      <h2
        id="todays-schedule-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Today&apos;s schedule
      </h2>

      {lessons.length === 0 ? (
        <EmptyCard
          icon="calendar"
          title="No lessons today"
          description="Enjoy your day off — new bookings will show up here."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {lessons.map((lesson) => (
            <DsCard key={lesson.id}>
              <div
                style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}
              >
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <DsAvatar name={lesson.studentName} size={44} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                        {lesson.subject} with {lesson.studentName}
                      </h3>
                      <DsBadge tone={STATUS_TONE[lesson.status]}>{STATUS_LABEL[lesson.status]}</DsBadge>
                    </div>
                    <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                      {formatSlotTime(lesson.time)} · {lesson.durationMinutes} min · {lesson.timezone}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                  <Link href="/tutor/schedule" style={{ textDecoration: 'none' }}>
                    <DsButton variant="outline" size="sm">
                      View
                    </DsButton>
                  </Link>
                </div>
              </div>
            </DsCard>
          ))}
        </div>
      )}
    </section>
  );
}

export const TodaysSchedule = memo(TodaysScheduleImpl);
