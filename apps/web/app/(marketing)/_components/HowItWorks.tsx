'use client';

import { DsIcon } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';
import { STEPS } from './data';

export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHead
        overline="HOW IT WORKS"
        title="A calm path from first lesson to real progress"
        sub="No noise, no pressure. Four clear steps designed to build understanding and confidence."
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {STEPS.map((step, i) => (
          <div key={step.title}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  background: 'var(--bg-brand-subtle)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <DsIcon name={step.icon} size={24} color="var(--brand-secondary)" />
              </div>
              <span style={{ font: 'var(--text-h3)', color: 'var(--neutral-300)' }}>{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: '0 0 10px' }}>{step.title}</h3>
            <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>{step.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
