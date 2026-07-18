'use client';

import { memo } from 'react';
import { DsCard, DsProgressBar } from '@acadaim/design-system';

/** Sprint 1.7 — mock teaching goals. Read-only, no persistence or backend. */

interface TeachingGoal {
  id: string;
  label: string;
  progress: number;
}

const GOALS: TeachingGoal[] = [
  { id: 'goal-1', label: 'Complete 20 lessons this month', progress: 65 },
  { id: 'goal-2', label: 'Maintain a 4.8+ average rating', progress: 96 },
  { id: 'goal-3', label: 'Respond to new bookings within 12 hours', progress: 80 },
];

function TeachingGoalsCardImpl() {
  return (
    <section aria-labelledby="teaching-goals-heading">
      <h2
        id="teaching-goals-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Teaching goals
      </h2>
      <DsCard>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {GOALS.map((goal) => (
            <div key={goal.id}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  font: 'var(--text-body-sm)',
                  color: 'var(--text-primary)',
                  marginBottom: 6,
                }}
              >
                <span>{goal.label}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{goal.progress}%</span>
              </div>
              <DsProgressBar value={goal.progress} />
            </div>
          ))}
        </div>
      </DsCard>
    </section>
  );
}

export const TeachingGoalsCard = memo(TeachingGoalsCardImpl);
