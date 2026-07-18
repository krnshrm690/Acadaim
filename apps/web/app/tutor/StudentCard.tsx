'use client';

import { memo, useId, useState } from 'react';
import { DsAvatar, DsBadge, DsButton, DsCard, DsProgressBar, type BadgeTone } from '@acadaim/design-system';
import { formatSlotDate } from '../(booking)/book/_lib/format';
import type { StudentStatus, TutorStudent } from './_lib/students';

const STATUS_TONE: Record<StudentStatus, BadgeTone> = {
  active: 'accent',
  completed: 'success',
  archived: 'neutral',
};

const STATUS_LABEL: Record<StudentStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  archived: 'Archived',
};

/**
 * "View profile" reveals extra mock detail inline rather than opening
 * @acadaim/design-system's DsDialog — that component renders a plain `<div>`
 * overlay with no `role="dialog"`/focus trap, so using it here would fail
 * the Sprint 1.7 "zero new WCAG violations" bar. An inline disclosure keeps
 * the same information without that gap.
 */
function StudentCardImpl({ student }: { student: TutorStudent }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();

  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <DsAvatar name={student.name} size={48} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                {student.name}
              </h3>
              <DsBadge tone={STATUS_TONE[student.status]}>{STATUS_LABEL[student.status]}</DsBadge>
            </div>
            <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
              {student.subjects.join(', ')} · {student.country}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            font: 'var(--text-caption)',
            color: 'var(--text-secondary)',
          }}
        >
          <div>Plan: {student.plan}</div>
          <div>Completed lessons: {student.completedLessons}</div>
          <div>Last lesson: {formatSlotDate(student.lastLessonDate)}</div>
        </div>

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              font: 'var(--text-caption)',
              color: 'var(--text-secondary)',
              marginBottom: 4,
            }}
          >
            <span>Progress</span>
            <span>{student.progress}%</span>
          </div>
          <DsProgressBar value={student.progress} />
        </div>

        {expanded ? (
          <div
            id={detailsId}
            style={{
              font: 'var(--text-caption)',
              color: 'var(--text-secondary)',
              borderTop: '1px solid var(--border-default)',
              paddingTop: 12,
            }}
          >
            <div>Enrolled since: {formatSlotDate(student.enrolledSince)}</div>
            <div>{student.notes}</div>
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <DsButton variant="outline" size="sm" onClick={() => setExpanded((current) => !current)}>
            {expanded ? 'Hide profile' : 'View profile'}
          </DsButton>
          <DsButton variant="outline" size="sm" disabled>
            Message
          </DsButton>
          <DsButton variant="accent" size="sm" disabled>
            Book follow-up
          </DsButton>
        </div>
      </div>
    </DsCard>
  );
}

export const StudentCard = memo(StudentCardImpl);
