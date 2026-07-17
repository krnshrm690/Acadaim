'use client';

import { DsAccordion, DsButton, DsIcon } from '@acadaim/design-system';
import { Section } from './Section';
import { FAQ_ITEMS } from './data';

export function Faq() {
  return (
    <Section id="faq" pad={96}>
      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 64, alignItems: 'start' }}>
        <div>
          <div style={{ font: 'var(--text-overline)', color: 'var(--brand-secondary)', letterSpacing: 'var(--letter-spacing-wide)', marginBottom: 12 }}>
            FAQ
          </div>
          <h2 style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', letterSpacing: 'var(--letter-spacing-tight)', margin: '0 0 16px' }}>
            Questions, answered
          </h2>
          <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', margin: '0 0 24px' }}>
            Everything you need to know before your first lesson.
          </p>
          <DsButton variant="ghost" size="md" icon={<DsIcon name="messages-square" size={18} />}>
            Contact support
          </DsButton>
        </div>
        <DsAccordion items={[...FAQ_ITEMS]} />
      </div>
    </Section>
  );
}
