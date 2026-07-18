'use client';

import { useSession } from 'next-auth/react';
import { useMemo } from 'react';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { getStudentActivity } from './_lib/activity';
import { getAverageRating, getRatingBreakdown, getReviews } from './_lib/reviews';
import { getSchedule, getTodaysLessons } from './_lib/schedule';
import { getQuickStats } from './_lib/stats';
import { QuickActions } from './QuickActions';
import { RecentStudentActivity } from './RecentStudentActivity';
import { ReviewsSection } from './ReviewsSection';
import { TeachingGoalsCard } from './TeachingGoalsCard';
import { TodaysSchedule } from './TodaysSchedule';
import { TutorQuickStats } from './TutorQuickStats';

export function TutorDashboardHomeClient() {
  const { data: session } = useSession();

  const schedule = useMemo(() => getSchedule(), []);
  const todaysLessons = useMemo(() => getTodaysLessons(schedule), [schedule]);
  const quickStats = useMemo(() => getQuickStats(), []);
  const activityEntries = useMemo(() => getStudentActivity(), []);
  const reviews = useMemo(() => getReviews(), []);
  const averageRating = useMemo(() => getAverageRating(reviews), [reviews]);
  const ratingBreakdown = useMemo(() => getRatingBreakdown(reviews), [reviews]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
      <div>
        <WelcomeHeader
          name={session?.user.name ?? ''}
          fallbackName="Tutor"
          subtitle="Here&apos;s what&apos;s happening with your students."
        />
        <TutorQuickStats stats={quickStats} />
      </div>

      <TodaysSchedule lessons={todaysLessons} />
      <RecentStudentActivity entries={activityEntries} />
      <ReviewsSection reviews={reviews} averageRating={averageRating} breakdown={ratingBreakdown} />
      <TeachingGoalsCard />
      <QuickActions />
    </div>
  );
}
