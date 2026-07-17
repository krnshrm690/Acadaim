'use client';

import { useEffect } from 'react';
import { recordTutorView } from '@/lib/recentlyViewedTutors';
import type { Tutor } from '../data';
import { AboutSection } from './AboutSection';
import { AvailabilitySection } from './AvailabilitySection';
import { MobileStickyCta } from './MobileStickyCta';
import type { TutorProfile } from './profileData';
import { ProfileHero } from './ProfileHero';
import { ReviewsSection } from './ReviewsSection';
import { SimilarTutorsSection } from './SimilarTutorsSection';
import { StatisticsSection } from './StatisticsSection';
import { StickySidebar } from './StickySidebar';
import { SubjectsSection } from './SubjectsSection';
import { TimelineSection } from './TimelineSection';

export function TutorProfileClient({
  profile,
  similarTutors,
}: {
  profile: TutorProfile;
  similarTutors: Tutor[];
}) {
  useEffect(() => {
    recordTutorView(profile.id);
  }, [profile.id]);

  return (
    <div className="wrap profile-wrap">
      <div className="profile-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, minWidth: 0 }}>
          <ProfileHero profile={profile} />
          <AboutSection profile={profile} />
          <SubjectsSection profile={profile} />
          <TimelineSection profile={profile} />
          <StatisticsSection profile={profile} />
          <ReviewsSection profile={profile} />
          <AvailabilitySection profile={profile} />
          <SimilarTutorsSection tutors={similarTutors} />
        </div>
        <StickySidebar profile={profile} />
      </div>
      <MobileStickyCta profile={profile} />
    </div>
  );
}
