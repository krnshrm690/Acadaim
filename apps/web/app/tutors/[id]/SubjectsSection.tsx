'use client';

import type { CSSProperties } from 'react';
import { DsCard, DsTag } from '@acadaim/design-system';
import type { TutorProfile } from './profileData';

export function SubjectsSection({ profile }: { profile: TutorProfile }) {
  return (
    <section
      aria-labelledby="subjects-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="subjects-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Subjects taught
      </h2>
      <div
        className="grid-auto"
        style={{ '--grid-cols': 2, '--grid-cols-tablet': 1 } as CSSProperties}
      >
        {profile.subjectDetails.map((detail) => (
          <DsCard key={detail.subject}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
                {detail.subject}
              </h3>
              <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', gap: 8, font: 'var(--text-body-sm)' }}>
                  <dt style={{ color: 'var(--text-secondary)' }}>Level:</dt>
                  <dd style={{ margin: 0, color: 'var(--text-primary)' }}>{detail.level}</dd>
                </div>
                <div style={{ display: 'flex', gap: 8, font: 'var(--text-body-sm)' }}>
                  <dt style={{ color: 'var(--text-secondary)' }}>Curriculum:</dt>
                  <dd style={{ margin: 0, color: 'var(--text-primary)' }}>{detail.curriculum}</dd>
                </div>
              </dl>
              <ul
                aria-label={`Exam boards for ${detail.subject}`}
                style={{
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                  padding: 0,
                  margin: 0,
                  listStyle: 'none',
                }}
              >
                {detail.examBoards.map((board) => (
                  <li key={board}>
                    <DsTag>{board}</DsTag>
                  </li>
                ))}
              </ul>
            </div>
          </DsCard>
        ))}
      </div>
    </section>
  );
}
