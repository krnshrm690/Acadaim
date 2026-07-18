'use client';

import { memo, type CSSProperties } from 'react';
import { EmptyCard } from '@/components/dashboard/EmptyCard';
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
        <EmptyCard
          icon="sparkles"
          title="No recommendations yet"
          description="Check back soon for tutors picked for you."
        />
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
