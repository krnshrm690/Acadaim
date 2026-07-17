'use client';

import type { CSSProperties } from 'react';
import { TutorCard } from '../TutorCard';
import type { Tutor } from '../data';

export function SimilarTutorsSection({ tutors }: { tutors: Tutor[] }) {
  if (tutors.length === 0) return null;

  return (
    <section
      aria-labelledby="similar-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="similar-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Similar tutors
      </h2>
      <div
        className="grid-auto"
        style={
          {
            '--grid-cols': tutors.length >= 4 ? 4 : tutors.length,
            '--grid-cols-tablet': 2,
          } as CSSProperties
        }
      >
        {tutors.map((tutor) => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
    </section>
  );
}
