'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useMemo, useState } from 'react';
import { readRecentlyViewedIds } from '@/lib/recentlyViewedTutors';
import { TUTORS } from '../tutors/data';
import { useSavedTutors } from '../tutors/[id]/useSavedTutors';
import { getActivityTimeline } from './_lib/activity';
import { getDashboardBookings } from './_lib/bookingsData';
import { getFavouriteTutors } from './_lib/favouriteTutors';
import { getRecommendedTutors } from './_lib/recommendedTutors';
import { readStudentProfile } from './_lib/studentProfile';
import { ActivityTimeline } from './ActivityTimeline';
import { ContinueLearningSection } from './ContinueLearningSection';
import { QuickActions } from './QuickActions';
import { QuickStats } from './QuickStats';
import { RecentlyViewedTutors } from './RecentlyViewedTutors';
import { RecommendedTutorsSection } from './RecommendedTutorsSection';
import { UpcomingLessonCard } from './UpcomingLessonCard';
import { WelcomeHeader } from './WelcomeHeader';

export function DashboardHomeClient() {
  const { data: session } = useSession();
  const { savedIds } = useSavedTutors();
  const [displayName, setDisplayName] = useState('');
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);

  useEffect(() => {
    const savedProfile = readStudentProfile();
    setDisplayName(savedProfile?.name || session?.user.name || '');
    setRecentlyViewedIds(readRecentlyViewedIds());
  }, [session?.user.name]);

  const bookings = useMemo(() => getDashboardBookings(), []);

  const upcomingBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'upcoming')
        .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)),
    [bookings],
  );
  const completedBookings = useMemo(
    () => bookings.filter((b) => b.status === 'completed'),
    [bookings],
  );

  const learningHours = useMemo(
    () =>
      Math.round((completedBookings.reduce((sum, b) => sum + b.durationMinutes, 0) / 60) * 10) / 10,
    [completedBookings],
  );

  const recentlyViewedTutors = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => TUTORS.find((tutor) => tutor.id === id))
        .filter((tutor): tutor is (typeof TUTORS)[number] => Boolean(tutor))
        .slice(0, 4),
    [recentlyViewedIds],
  );

  const favouriteTutors = useMemo(() => getFavouriteTutors(savedIds), [savedIds]);

  const recommendedTutors = useMemo(() => {
    const excludeIds = [...savedIds, ...recentlyViewedIds];
    return getRecommendedTutors(excludeIds, 4);
  }, [savedIds, recentlyViewedIds]);

  const activityEntries = useMemo(() => getActivityTimeline(), []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
      <div>
        <WelcomeHeader name={displayName} />
        <QuickStats
          upcomingCount={upcomingBookings.length}
          completedCount={completedBookings.length}
          favouritesCount={favouriteTutors.length}
          learningHours={learningHours}
        />
      </div>

      <UpcomingLessonCard booking={upcomingBookings[0] ?? null} />
      <ContinueLearningSection bookings={bookings} />
      <RecentlyViewedTutors tutors={recentlyViewedTutors} />
      <RecommendedTutorsSection tutors={recommendedTutors} />
      <ActivityTimeline entries={activityEntries} />
      <QuickActions />
    </div>
  );
}
