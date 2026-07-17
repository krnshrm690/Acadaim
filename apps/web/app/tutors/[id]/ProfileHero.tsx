'use client';

import { DsAvatar, DsBadge, DsButton, DsIcon } from '@acadaim/design-system';
import { useBookTrialCta } from './useBookTrialCta';
import { useSavedTutors } from './useSavedTutors';
import type { TutorProfile } from './profileData';

export function ProfileHero({ profile }: { profile: TutorProfile }) {
  const bookTrial = useBookTrialCta(profile.id);
  const { isSaved, toggleSave } = useSavedTutors();
  const saved = isSaved(profile.id);

  return (
    <section
      aria-labelledby="profile-name"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <DsAvatar name={profile.name} size={96} status={profile.online ? 'online' : 'offline'} />
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1
              id="profile-name"
              style={{ font: 'var(--text-h1)', color: 'var(--text-primary)', margin: 0 }}
            >
              {profile.name}
            </h1>
            {profile.verified && (
              <DsBadge tone="accent">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <DsIcon name="badge-check" size={14} />
                  Verified
                </span>
              </DsBadge>
            )}
          </div>
          <p
            style={{
              font: 'var(--text-body-lg)',
              color: 'var(--text-secondary)',
              margin: '4px 0 0',
            }}
          >
            {profile.subjects.join(' · ')} tutor
          </p>

          <div
            style={{
              display: 'flex',
              gap: 20,
              flexWrap: 'wrap',
              marginTop: 16,
              font: 'var(--text-body-sm)',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="star" size={16} color="var(--color-warning)" />
              <strong style={{ color: 'var(--text-primary)' }}>
                {profile.rating.toFixed(1)}
              </strong>{' '}
              ({profile.reviews} reviews)
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="map-pin" size={16} color="var(--neutral-400)" />
              {profile.country}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="languages" size={16} color="var(--neutral-400)" />
              Speaks {profile.languages.join(', ')}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="graduation-cap" size={16} color="var(--neutral-400)" />
              {profile.experienceYears} {profile.experienceYears === 1 ? 'year' : 'years'}{' '}
              experience
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon
                name={profile.online ? 'wifi' : 'wifi-off'}
                size={16}
                color={profile.online ? 'var(--color-success)' : 'var(--neutral-400)'}
              />
              {profile.online ? 'Online now' : 'Currently offline'}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="clock" size={16} color="var(--neutral-400)" />
              Replies within {profile.responseTimeHours}h
            </span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ font: 'var(--text-h2)', color: 'var(--text-primary)' }}>
          ${profile.rate}
          <span style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)' }}>/hr</span>
        </span>
        <DsButton variant="accent" size="lg" onClick={bookTrial}>
          Book Trial Lesson
        </DsButton>
        <DsButton
          variant="outline"
          size="lg"
          icon={<DsIcon name={saved ? 'bookmark-check' : 'bookmark'} size={18} />}
          onClick={() => toggleSave(profile.id)}
        >
          {saved ? 'Saved' : 'Save Tutor'}
        </DsButton>
      </div>
    </section>
  );
}
