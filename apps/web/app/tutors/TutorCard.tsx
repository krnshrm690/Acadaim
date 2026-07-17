'use client';

import { memo } from 'react';
import Link from 'next/link';
import { DsAvatar, DsBadge, DsButton, DsCard, DsIcon, DsTag } from '@acadaim/design-system';
import type { Tutor } from './data';

function TutorCardImpl({ tutor }: { tutor: Tutor }) {
  return (
    <DsCard>
      <article
        aria-labelledby={`${tutor.id}-name`}
        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <DsAvatar name={tutor.name} size={56} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h3
                id={`${tutor.id}-name`}
                style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}
              >
                {tutor.name}
              </h3>
              {tutor.verified && <DsBadge tone="accent">Verified</DsBadge>}
            </div>
            <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
              {tutor.subjects.join(' · ')}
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
            {tutor.rating.toFixed(1)} ({tutor.reviews})
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <DsIcon name="map-pin" size={16} color="var(--neutral-400)" />
            {tutor.country}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <DsIcon name="clock" size={16} color="var(--neutral-400)" />
            Replies within {tutor.responseTimeHours}h
          </span>
        </div>

        <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
          Speaks {tutor.languages.join(', ')} · {tutor.experienceYears}{' '}
          {tutor.experienceYears === 1 ? 'year' : 'years'} experience
        </div>

        <p
          style={{
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {tutor.bio}
        </p>

        <ul
          aria-label={`${tutor.name}'s specialties`}
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            padding: 0,
            margin: 0,
            listStyle: 'none',
          }}
        >
          {tutor.tags.slice(0, 3).map((tag) => (
            <li key={tag}>
              <DsTag>{tag}</DsTag>
            </li>
          ))}
        </ul>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 4,
          }}
        >
          <span style={{ font: 'var(--text-h3)', color: 'var(--text-primary)' }}>
            ${tutor.rate}
            <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>/hr</span>
          </span>
          <Link
            href={`/tutors/${tutor.id}`}
            style={{ textDecoration: 'none' }}
            aria-label={`View ${tutor.name}'s full profile`}
          >
            <DsButton variant="primary" size="sm">
              View Profile
            </DsButton>
          </Link>
        </div>
      </article>
    </DsCard>
  );
}

export const TutorCard = memo(TutorCardImpl);
