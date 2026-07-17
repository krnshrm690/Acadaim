'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { DsButton, DsIcon, DsSubjectCard } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';
import { MARKETING_PATHS, SUBJECTS } from './data';

export function Subjects() {
  return (
    <Section bg="var(--bg-surface)" id="subjects">
      <SectionHead
        overline="SUBJECTS"
        title="Explore what you want to master"
        sub="From core curriculum to exam preparation, find a verified expert in minutes."
      />
      <div
        className="grid-auto"
        style={{ '--grid-cols': 3, '--grid-cols-tablet': 2 } as CSSProperties}
      >
        {SUBJECTS.map((subject) => (
          <DsSubjectCard
            key={subject.name}
            icon={<DsIcon name={subject.icon} size={24} />}
            name={subject.name}
            description={subject.description}
            tutorCount={subject.tutorCount}
          />
        ))}
      </div>
      <div style={{ marginTop: 40, textAlign: 'center' }}>
        <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
          <DsButton
            variant="outline"
            size="md"
            icon={<DsIcon name="arrow-right" size={18} />}
            iconPosition="right"
          >
            View all subjects
          </DsButton>
        </Link>
      </div>
    </Section>
  );
}
