'use client';

import Link from 'next/link';
import { memo } from 'react';
import { DsAvatar, DsBadge, DsButton, DsCard, DsIcon } from '@acadaim/design-system';
import type { Tutor } from '../../tutors/data';

function FavouriteTutorCardImpl({
  tutor,
  onRemove,
}: {
  tutor: Tutor;
  onRemove: (tutorId: string) => void;
}) {
  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <DsAvatar name={tutor.name} size={48} />
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                {tutor.name}
              </h2>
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
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <DsIcon name="star" size={16} color="var(--color-warning)" />
            {tutor.rating.toFixed(1)} ({tutor.reviews})
          </span>
          <span style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-primary)' }}>
            ${tutor.rate}/hr
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link href={`/tutors/${tutor.id}`} style={{ textDecoration: 'none' }}>
            <DsButton variant="outline" size="sm">
              View Profile
            </DsButton>
          </Link>
          <Link href={`/book?tutorId=${tutor.id}`} style={{ textDecoration: 'none' }}>
            <DsButton variant="accent" size="sm">
              Book Lesson
            </DsButton>
          </Link>
          <DsButton
            variant="ghost"
            size="sm"
            icon={<DsIcon name="trash-2" size={16} />}
            onClick={() => onRemove(tutor.id)}
          >
            Remove
          </DsButton>
        </div>
      </div>
    </DsCard>
  );
}

export const FavouriteTutorCard = memo(FavouriteTutorCardImpl);
