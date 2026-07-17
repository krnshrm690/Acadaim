'use client';

import { memo, type CSSProperties } from 'react';
import { DsIcon, DsStatCard } from '@acadaim/design-system';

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
    <div
      className="grid-auto"
      style={
        { '--grid-cols': 4, '--grid-cols-tablet': 2, '--grid-cols-mobile': 2 } as CSSProperties
      }
    >
      <DsStatCard
        value={upcomingCount}
        label="Upcoming lessons"
        icon={<DsIcon name="calendar-check" size={20} />}
      />
      <DsStatCard
        value={completedCount}
        label="Completed lessons"
        icon={<DsIcon name="circle-check" size={20} />}
      />
      <DsStatCard
        value={favouritesCount}
        label="Favourite tutors"
        icon={<DsIcon name="heart" size={20} />}
      />
      <DsStatCard
        value={`${learningHours}h`}
        label="Learning hours"
        icon={<DsIcon name="clock" size={20} />}
      />
    </div>
  );
}

export const QuickStats = memo(QuickStatsImpl);
