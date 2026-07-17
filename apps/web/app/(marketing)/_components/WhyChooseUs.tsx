'use client';

import type { CSSProperties } from 'react';
import { DsIcon } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';
import { WHY_CHOOSE_US } from './data';

export function WhyChooseUs() {
  return (
    <Section id="why-acadaim">
      <SectionHead
        overline="WHY ACADAIM"
        title="Everything you need to learn with confidence"
        center
        sub="Built for students who want to achieve, and parents who need to trust the process."
      />
      <div
        className="grid-auto"
        style={{ '--grid-cols': 3, '--grid-cols-tablet': 2 } as CSSProperties}
      >
        {WHY_CHOOSE_US.map((feature) => (
          <div key={feature.title} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                background: 'var(--bg-brand-subtle)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <DsIcon name={feature.icon} size={22} color="var(--brand-secondary)" />
            </div>
            <h3 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
              {feature.title}
            </h3>
            <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
