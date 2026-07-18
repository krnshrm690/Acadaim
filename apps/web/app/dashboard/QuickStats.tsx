'use client';

import { memo } from 'react';
import { StatCardGrid } from '@/components/dashboard/StatCardGrid';

export interface QuickStatsProps {
  upcomingCount: number;
  completedCount: number;
  favouritesCount: number;
  learningHours: number;
}

function QuickStatsImpl({
  upcomingCount,
  completedCount,
  favouritesCount,
  learningHours,
}: QuickStatsProps) {
  return (
    <StatCardGrid
      stats={[
        { value: upcomingCount, label: 'Upcoming lessons', icon: 'calendar-check' },
        { value: completedCount, label: 'Completed lessons', icon: 'circle-check' },
        { value: favouritesCount, label: 'Favourite tutors', icon: 'heart' },
        { value: `${learningHours}h`, label: 'Learning hours', icon: 'clock' },
      ]}
    />
  );
}

export const QuickStats = memo(QuickStatsImpl);
