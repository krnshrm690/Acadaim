'use client';

import Link from 'next/link';
import { memo } from 'react';
import { DsAvatar, DsBadge, DsButton, DsCard, DsIcon, type BadgeTone } from '@acadaim/design-system';
import { formatSlotDate, formatSlotTime } from '../(booking)/book/_lib/format';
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

function LessonCardImpl({ lesson }: { lesson: ScheduledLesson }) {
  return (
    <DsCard>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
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
              {formatSlotDate(lesson.date)} · {formatSlotTime(lesson.time)} · {lesson.timezone}
            </div>
            <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
              {lesson.durationMinutes} min
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <Link
            href="/tutor/students"
            style={{ textDecoration: 'none' }}
            aria-label={`View ${lesson.studentName}'s profile`}
          >
            <DsButton variant="outline" size="sm">
              View
            </DsButton>
          </Link>
          <DsButton variant="outline" size="sm" disabled>
            Reschedule
          </DsButton>
          <DsButton variant="outline" size="sm" disabled>
            Cancel
          </DsButton>
          <DsButton variant="accent" size="sm" disabled icon={<DsIcon name="check" size={16} />}>
            Mark complete
          </DsButton>
        </div>
      </div>
    </DsCard>
  );
}

export const LessonCard = memo(LessonCardImpl);
