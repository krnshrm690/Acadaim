'use client';

import { ActivityTimeline as SharedActivityTimeline } from '@/components/dashboard/ActivityTimeline';
import type { TimelineEntry } from '@/components/dashboard/ActivityTimeline';

export function RecentStudentActivity({ entries }: { entries: TimelineEntry[] }) {
  return (
    <SharedActivityTimeline
      entries={entries}
      heading="Recent student activity"
      headingId="student-activity-heading"
      emptyIcon="activity"
      emptyTitle="No recent activity"
      emptyDescription="Updates from your students will show up here."
    />
  );
}
