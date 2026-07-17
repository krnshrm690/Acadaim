'use client';

import { DsButton, DsIcon } from '@acadaim/design-system';
import { Section } from './Section';
import { FEATURES } from './data';

export function Platform() {
  return (
    <Section id="platform" style={{ background: 'var(--primary-900)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(37,99,235,0.16)',
              marginBottom: 24,
            }}
          >
            <DsIcon name="sparkles" size={16} color="var(--secondary-300)" />
            <span style={{ font: 'var(--text-caption)', color: 'var(--secondary-200)' }}>Acadaim AI</span>
          </div>
          <h2 style={{ font: 'var(--text-display-4)', color: 'white', letterSpacing: 'var(--letter-spacing-tight)', margin: '0 0 16px' }}>
            An intelligent companion that teaches, not just answers
          </h2>
          <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-inverse-secondary)', margin: '0 0 32px' }}>
            Between lessons, Acadaim AI works like your most patient teacher — explaining concepts, setting
            practice and pointing out exactly what to study next.
          </p>
          <DsButton variant="accent" size="lg" icon={<DsIcon name="arrow-right" size={18} />} iconPosition="right">
            See the AI tutor
          </DsButton>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              style={{ padding: 24, borderRadius: 'var(--radius-card)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(37,99,235,0.18)',
                  display: 'grid',
                  placeItems: 'center',
                  marginBottom: 16,
                }}
              >
                <DsIcon name={feature.icon} size={22} color="var(--secondary-300)" />
              </div>
              <h3 style={{ font: 'var(--text-body-lg-medium)', color: 'white', margin: '0 0 8px' }}>{feature.title}</h3>
              <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)', margin: 0 }}>{feature.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
