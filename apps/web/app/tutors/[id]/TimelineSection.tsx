'use client';

import { DsIcon } from '@acadaim/design-system';
import type { TimelineEntryType, TutorProfile } from './profileData';

const ICONS: Record<TimelineEntryType, string> = {
  education: 'graduation-cap',
  position: 'briefcase',
  certification: 'badge-check',
  award: 'award',
};

const LABELS: Record<TimelineEntryType, string> = {
  education: 'Education',
  position: 'Teaching position',
  certification: 'Certification',
  award: 'Award',
};

export function TimelineSection({ profile }: { profile: TutorProfile }) {
  return (
    <section
      aria-labelledby="timeline-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="timeline-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Experience &amp; qualifications
      </h2>
      <ol
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          padding: 0,
          margin: 0,
          listStyle: 'none',
        }}
      >
        {profile.timeline.map((entry, index) => (
          <li key={`${entry.type}-${index}`} style={{ display: 'flex', gap: 16 }}>
            <div
              aria-hidden="true"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'var(--bg-brand-subtle)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <DsIcon name={ICONS[entry.type]} size={18} color="var(--brand-secondary)" />
            </div>
            <div>
              <span
                style={{
                  font: 'var(--text-overline)',
                  color: 'var(--brand-secondary)',
                  letterSpacing: 'var(--letter-spacing-wide)',
                }}
              >
                {LABELS[entry.type].toUpperCase()}
              </span>
              <h3
                style={{
                  font: 'var(--text-h3)',
                  color: 'var(--text-primary)',
                  margin: '4px 0 2px',
                }}
              >
                {entry.title}
              </h3>
              <div style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-secondary)' }}>
                {entry.organization} · {entry.period}
              </div>
              {entry.description && (
                <p
                  style={{
                    font: 'var(--text-body-sm)',
                    color: 'var(--text-secondary)',
                    margin: '6px 0 0',
                  }}
                >
                  {entry.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
