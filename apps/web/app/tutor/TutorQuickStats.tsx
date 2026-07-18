'use client';

import { memo } from 'react';
import { StatCardGrid } from '@/components/dashboard/StatCardGrid';
import { formatCurrency } from '../(booking)/book/_lib/format';
import type { TutorQuickStats as TutorQuickStatsData } from './_lib/stats';

function TutorQuickStatsImpl({ stats }: { stats: TutorQuickStatsData }) {
  return (
    <StatCardGrid
      columns={6}
      tabletColumns={3}
      mobileColumns={2}
      stats={[
        { value: stats.upcomingLessons, label: 'Upcoming lessons', icon: 'calendar-check' },
        { value: stats.totalStudents, label: 'Total students', icon: 'users' },
        { value: stats.completedLessons, label: 'Lessons completed', icon: 'circle-check' },
        { value: formatCurrency(stats.monthlyEarnings), label: 'Monthly earnings', icon: 'wallet' },
        { value: stats.averageRating.toFixed(1), label: 'Average rating', icon: 'star' },
        { value: `${stats.responseRate}%`, label: 'Response rate', icon: 'zap' },
      ]}
    />
  );
}

export const TutorQuickStats = memo(TutorQuickStatsImpl);
