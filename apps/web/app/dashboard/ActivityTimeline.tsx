'use client';

import { memo } from 'react';
import { DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import type { ActivityEntry, ActivityType } from './_lib/activity';

const ICONS: Record<ActivityType, string> = {
  booking: 'calendar-check',
  lesson_completed: 'circle-check',
  favourite: 'heart',
  profile: 'user',
  review: 'star',
};

function formatRelativeTime(iso: string): string {
  const hours = Math.round((Date.now() - new Date(iso).getTime()) / (60 * 60 * 1000));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function ActivityTimelineImpl({ entries }: { entries: ActivityEntry[] }) {
  return (
    <section aria-labelledby="activity-heading">
      <h2
        id="activity-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Recent activity
      </h2>

      {entries.length === 0 ? (
        <DsCard>
          <DsEmptyState
            icon={<DsIcon name="activity" size={24} />}
            title="No activity yet"
            description="Your bookings, favourites, and profile updates will show up here."
          />
        </DsCard>
      ) : (
        <DsCard>
          <ol
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              padding: 0,
              margin: 0,
              listStyle: 'none',
            }}
          >
            {entries.map((entry) => (
              <li key={entry.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'var(--bg-accent-subtle)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <DsIcon name={ICONS[entry.type]} size={16} color="var(--brand-secondary)" />
                </span>
                <div>
                  <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-primary)' }}>
                    {entry.title}
                  </div>
                  <time
                    dateTime={entry.timestamp}
                    style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}
                  >
                    {formatRelativeTime(entry.timestamp)}
                  </time>
                </div>
              </li>
            ))}
          </ol>
        </DsCard>
      )}
    </section>
  );
}

export const ActivityTimeline = memo(ActivityTimelineImpl);
