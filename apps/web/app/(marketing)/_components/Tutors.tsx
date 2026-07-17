'use client';

import { DsButton, DsIcon, DsTutorCard } from '@acadaim/design-system';
import { Section } from './Section';
import { TUTORS } from './data';

export function Tutors() {
  return (
    <Section bg="var(--bg-surface)" id="tutors">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 48 }}>
        <div style={{ maxWidth: 620 }}>
          <div style={{ font: 'var(--text-overline)', color: 'var(--brand-secondary)', letterSpacing: 'var(--letter-spacing-wide)', marginBottom: 12 }}>
            TUTORS
          </div>
          <h2 style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', letterSpacing: 'var(--letter-spacing-tight)', margin: '0 0 16px' }}>
            Teachers you can trust
          </h2>
          <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', margin: 0 }}>
            Every tutor is interviewed, credential-checked and rated by real students.
          </p>
        </div>
        <DsButton variant="outline" size="md" icon={<DsIcon name="arrow-right" size={18} />} iconPosition="right">
          Browse all tutors
        </DsButton>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {TUTORS.map((tutor) => (
          <DsTutorCard key={tutor.name} {...tutor} subjects={[...tutor.subjects]} languages={[...tutor.languages]} />
        ))}
      </div>
    </Section>
  );
}
