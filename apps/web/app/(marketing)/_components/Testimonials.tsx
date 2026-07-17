'use client';

import type { CSSProperties } from 'react';
import { DsTestimonial } from '@acadaim/design-system';
import { Section, SectionHead } from './Section';
import { TESTIMONIALS } from './data';

export function Testimonials() {
  return (
    <Section id="stories">
      <SectionHead overline="SUCCESS STORIES" title="Progress families can feel" center />
      <div
        className="grid-auto"
        style={{ '--grid-cols': 3, '--grid-cols-tablet': 2 } as CSSProperties}
      >
        {TESTIMONIALS.map((testimonial) => (
          <DsTestimonial key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </Section>
  );
}
