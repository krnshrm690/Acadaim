'use client';

import Link from 'next/link';
import { useMemo, type CSSProperties } from 'react';
import { DsButton, DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import { useSavedTutors } from '../../tutors/[id]/useSavedTutors';
import { getFavouriteTutors } from '../_lib/favouriteTutors';
import { FavouriteTutorCard } from './FavouriteTutorCard';

export function FavouritesPageClient() {
  const { savedIds, toggleSave } = useSavedTutors();
  const favourites = useMemo(() => getFavouriteTutors(savedIds), [savedIds]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Favourite Tutors
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Tutors you&apos;ve saved for later.
        </p>
      </div>

      {favourites.length === 0 ? (
        <DsCard>
          <DsEmptyState
            icon={<DsIcon name="heart" size={24} />}
            title="No favourite tutors yet"
            description="Save tutors you like from their profile page to find them here."
            action={
              <Link href="/tutors" style={{ textDecoration: 'none' }}>
                <DsButton variant="accent">Browse tutors</DsButton>
              </Link>
            }
          />
        </DsCard>
      ) : (
        <div
          className="grid-auto"
          style={
            { '--grid-cols': 3, '--grid-cols-tablet': 2, '--grid-cols-mobile': 1 } as CSSProperties
          }
        >
          {favourites.map((tutor) => (
            <FavouriteTutorCard key={tutor.id} tutor={tutor} onRemove={toggleSave} />
          ))}
        </div>
      )}
    </div>
  );
}
