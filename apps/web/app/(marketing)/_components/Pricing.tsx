'use client';

import { DsPricingCard } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';

export function Pricing() {
  return (
    <Section bg="var(--bg-surface)" id="pricing">
      <SectionHead
        overline="PRICING"
        title="Simple, transparent pricing"
        center
        sub="Pay per lesson or subscribe for consistent progress. No hidden fees, cancel anytime."
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 960, margin: '0 auto', alignItems: 'start' }}>
        <DsPricingCard
          name="Trial"
          price={0}
          period="first lesson"
          description="Try Acadaim, risk-free"
          features={['1 trial lesson', 'Choose any tutor', 'No commitment', 'No card required']}
          ctaLabel="Book Trial"
        />
        <DsPricingCard
          name="Growth"
          price={129}
          description="Consistent weekly progress"
          highlighted
          features={['4 lessons / month', 'Weekly progress reports', 'AI study planner', 'Homework assistant', 'Priority support']}
          ctaLabel="Start Growth"
        />
        <DsPricingCard
          name="Intensive"
          price={399}
          description="Exam prep and fast tracks"
          features={['12 lessons / month', 'Dedicated tutor match', 'Weekly parent reports', 'Full AI suite']}
          ctaLabel="Start Intensive"
        />
      </div>
    </Section>
  );
}
