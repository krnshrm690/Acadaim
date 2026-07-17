'use client';

import { DsIcon, DsStatCard } from '@acadaim/design-system';
import { Section } from './Section';
import { COUNTRIES } from './data';

export function TrustBar() {
  return (
    <Section pad={72}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ font: 'var(--text-overline)', color: 'var(--text-secondary)', letterSpacing: 'var(--letter-spacing-wide)' }}>
          TRUSTED BY STUDENTS AND FAMILIES ACROSS
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 40px', justifyContent: 'center', marginBottom: 56 }}>
        {COUNTRIES.map((country) => (
          <span
            key={country}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--text-body-md-medium)', color: 'var(--text-secondary)' }}
          >
            <DsIcon name="map-pin" size={16} color="var(--neutral-400)" />
            {country}
          </span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        <DsStatCard value="42,000+" label="Students taught worldwide" icon={<DsIcon name="globe" size={20} />} />
        <DsStatCard value="94%" label="Lesson completion rate" trend={4} />
        <DsStatCard value="4.9/5" label="Average tutor rating" icon={<DsIcon name="star" size={20} />} />
        <DsStatCard value="1,600+" label="Verified tutors" icon={<DsIcon name="badge-check" size={20} />} />
      </div>
    </Section>
  );
}
