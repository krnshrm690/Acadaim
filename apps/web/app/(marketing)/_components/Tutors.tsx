'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { DsAvatar, DsBadge, DsButton, DsCard, DsIcon } from '@acadaim/design-system';
import { Section } from './Section';
import { MARKETING_PATHS, TUTORS } from './data';

export function Tutors() {
  return (
    <Section bg="var(--bg-surface)" id="tutors">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 24,
          marginBottom: 48,
        }}
      >
        <div style={{ maxWidth: 620 }}>
          <div
            style={{
              font: 'var(--text-overline)',
              color: 'var(--brand-secondary)',
              letterSpacing: 'var(--letter-spacing-wide)',
              marginBottom: 12,
            }}
          >
            TUTORS
          </div>
          <h2
            style={{
              font: 'var(--text-display-4)',
              color: 'var(--text-primary)',
              letterSpacing: 'var(--letter-spacing-tight)',
              margin: '0 0 16px',
            }}
          >
            Teachers you can trust
          </h2>
          <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', margin: 0 }}>
            Every tutor is interviewed, credential-checked and rated by real students.
          </p>
        </div>
        <Link href={MARKETING_PATHS.tutorsPage} style={{ textDecoration: 'none' }}>
          <DsButton
            variant="outline"
            size="md"
            icon={<DsIcon name="arrow-right" size={18} />}
            iconPosition="right"
          >
            Browse all tutors
          </DsButton>
        </Link>
      </div>
      <div
        className="grid-auto"
        style={{ '--grid-cols': 3, '--grid-cols-tablet': 2 } as CSSProperties}
      >
        {TUTORS.map((tutor) => (
          <DsCard key={tutor.name}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <DsAvatar name={tutor.name} size={64} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ font: 'var(--text-h3)', color: 'var(--text-primary)' }}>
                      {tutor.name}
                    </span>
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
                  flexWrap: 'wrap',
                  font: 'var(--text-body-sm)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <DsIcon name="star" size={16} color="var(--color-warning)" />
                  {tutor.rating.toFixed(1)} ({tutor.reviews})
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <DsIcon name="map-pin" size={16} color="var(--neutral-400)" />
                  {tutor.country}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 4,
                }}
              >
                <span style={{ font: 'var(--text-h3)', color: 'var(--text-primary)' }}>
                  ${tutor.rate}
                  <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                    /hr
                  </span>
                </span>
                <Link
                  href={`${MARKETING_PATHS.tutorsPage}?q=${encodeURIComponent(tutor.name)}`}
                  style={{ textDecoration: 'none' }}
                >
                  <DsButton variant="primary" size="sm">
                    View Profile
                  </DsButton>
                </Link>
              </div>
            </div>
          </DsCard>
        ))}
      </div>
    </Section>
  );
}
