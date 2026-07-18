'use client';

import { memo } from 'react';
import { DsCard, DsIcon } from '@acadaim/design-system';
import { EmptyCard } from './EmptyCard';

/**
 * Sprint 1.7 — extracted from the Student dashboard's ActivityTimeline.tsx
 * (Sprint 1.6) so the Tutor dashboard's "Recent student activity" can reuse
 * the same list/empty-state layout instead of redefining it.
 */
export interface TimelineEntry {
  id: string;
  icon: string;
  title: string;
  timestamp: string;
}

function formatRelativeTime(iso: string): string {
  const hours = Math.round((Date.now() - new Date(iso).getTime()) / (60 * 60 * 1000));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function ActivityTimelineImpl({
  entries,
  heading,
  headingId,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}: {
  entries: TimelineEntry[];
  heading: string;
  headingId: string;
  emptyIcon: string;
  emptyTitle: string;
  emptyDescription: string;
}) {
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}>
        {heading}
      </h2>

      {entries.length === 0 ? (
        <EmptyCard icon={emptyIcon} title={emptyTitle} description={emptyDescription} />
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
                  <DsIcon name={entry.icon} size={16} color="var(--brand-secondary)" />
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
