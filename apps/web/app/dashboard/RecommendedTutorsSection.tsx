'use client';

import { memo, type CSSProperties } from 'react';
import { DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import { TutorCard } from '../tutors/TutorCard';
import type { Tutor } from '../tutors/data';

function RecommendedTutorsSectionImpl({ tutors }: { tutors: Tutor[] }) {
  return (
    <section aria-labelledby="recommended-heading">
      <h2
        id="recommended-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Recommended for you
      </h2>

      {tutors.length === 0 ? (
        <DsCard>
          <DsEmptyState
            icon={<DsIcon name="sparkles" size={24} />}
            title="No recommendations yet"
            description="Check back soon for tutors picked for you."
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

export const RecommendedTutorsSection = memo(RecommendedTutorsSectionImpl);
