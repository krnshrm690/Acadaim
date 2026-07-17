'use client';

import { memo } from 'react';
import { DsAvatar, DsBadge, DsCard, DsIcon } from '@acadaim/design-system';
import type { TutorProfile } from '../../tutors/[id]/profileData';

function TutorSummaryCardImpl({ profile }: { profile: TutorProfile }) {
  return (
    <div className="sticky-sidebar" style={{ position: 'sticky', top: 24 }}>
      <DsCard>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <DsAvatar name={profile.name} size={56} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ font: 'var(--text-h3)', color: 'var(--text-primary)' }}>
                  {profile.name}
                </span>
                {profile.verified && <DsBadge tone="accent">Verified</DsBadge>}
              </div>
              <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                {profile.subjects.join(' · ')}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 16,
              flexWrap: 'wrap',
              font: 'var(--text-body-sm)',
              color: 'var(--text-secondary)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="star" size={16} color="var(--color-warning)" />
              {profile.rating.toFixed(1)} ({profile.reviews})
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <DsIcon name="map-pin" size={16} color="var(--neutral-400)" />
              {profile.country}
            </span>
          </div>

          <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: 16 }}>
            <span style={{ font: 'var(--text-h2)', color: 'var(--text-primary)' }}>
              ${profile.rate}
            </span>
            <span style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)' }}>/hr</span>
          </div>
        </div>
      </DsCard>
    </div>
  );
}

export const TutorSummaryCard = memo(TutorSummaryCardImpl);
