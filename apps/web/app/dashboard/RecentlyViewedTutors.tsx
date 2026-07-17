'use client';

import { memo, type CSSProperties } from 'react';
import { DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import { TutorCard } from '../tutors/TutorCard';
import type { Tutor } from '../tutors/data';

function RecentlyViewedTutorsImpl({ tutors }: { tutors: Tutor[] }) {
  return (
    <section aria-labelledby="recently-viewed-heading">
      <h2
        id="recently-viewed-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Recently viewed
      </h2>

      {tutors.length === 0 ? (
        <DsCard>
          <DsEmptyState
            icon={<DsIcon name="eye" size={24} />}
            title="No tutors viewed yet"
            description="Tutors you look at will show up here so you can find them again quickly."
          />
        </DsCard>
      ) : (
        <div
          className="grid-auto"
          style={
            { '--grid-cols': 4, '--grid-cols-tablet': 2, '--grid-cols-mobile': 1 } as CSSProperties
          }
        >
          {tutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      )}
    </section>
  );
}

export const RecentlyViewedTutors = memo(RecentlyViewedTutorsImpl);
