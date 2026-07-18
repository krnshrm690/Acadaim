'use client';

import { ActivityTimeline as SharedActivityTimeline } from '@/components/dashboard/ActivityTimeline';
import type { ActivityEntry } from './_lib/activity';

export function ActivityTimeline({ entries }: { entries: ActivityEntry[] }) {
  return (
    <SharedActivityTimeline
      entries={entries}
      heading="Recent activity"
      headingId="activity-heading"
      emptyIcon="activity"
      emptyTitle="No activity yet"
      emptyDescription="Your bookings, favourites, and profile updates will show up here."
    />
  );
}
