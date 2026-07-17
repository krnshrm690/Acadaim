'use client';

import { DsTestimonial } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';
import { TESTIMONIALS } from './data';

export function Testimonials() {
  return (
    <Section id="stories">
      <SectionHead overline="SUCCESS STORIES" title="Progress families can feel" center />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {TESTIMONIALS.map((testimonial) => (
          <DsTestimonial key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </Section>
  );
}
