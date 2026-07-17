'use client';

import type { CSSProperties } from 'react';
import { DsIcon, DsStatCard } from '@acadaim/design-system';
import type { TutorProfile } from './profileData';

export function StatisticsSection({ profile }: { profile: TutorProfile }) {
  const { statistics } = profile;

  return (
    <section
      aria-labelledby="stats-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="stats-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Track record
      </h2>
      <div
        className="grid-auto"
        style={
          { '--grid-cols': 3, '--grid-cols-tablet': 2, '--grid-cols-mobile': 2 } as CSSProperties
        }
      >
        <DsStatCard
          value={statistics.lessonsTaught.toLocaleString()}
          label="Lessons taught"
          icon={<DsIcon name="video" size={20} />}
        />
        <DsStatCard
          value={statistics.studentsCount.toLocaleString()}
          label="Students taught"
          icon={<DsIcon name="users" size={20} />}
        />
        <DsStatCard
          value={`${statistics.avgResponseTimeHours}h`}
          label="Average response time"
          icon={<DsIcon name="clock" size={20} />}
        />
        <DsStatCard
          value={`${statistics.completionRate}%`}
          label="Lesson completion rate"
          icon={<DsIcon name="check-circle" size={20} />}
        />
        <DsStatCard
          value={`${statistics.repeatStudentsRate}%`}
          label="Repeat students"
          icon={<DsIcon name="trending-up" size={20} />}
        />
        <DsStatCard
          value={statistics.rating.toFixed(1)}
          label="Average rating"
          icon={<DsIcon name="star" size={20} />}
        />
      </div>
    </section>
  );
}
