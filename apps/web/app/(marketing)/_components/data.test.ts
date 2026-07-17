import { describe, expect, it } from 'vitest';
import {
  COUNTRIES,
  FAQ_ITEMS,
  MARKETING_PATHS,
  STEPS,
  SUBJECTS,
  TESTIMONIALS,
  TUTORS,
} from './data';

describe('MARKETING_PATHS', () => {
  it('points every anchor path at a section id that Homepage sections actually render', () => {
    // Section ids from Subjects/Tutors/Pricing/Faq — kept in sync by hand,
    // this test is what catches drift if a section id or path changes.
    const anchorTargets = new Set(['subjects', 'tutors', 'pricing', 'faq']);
    for (const [key, path] of Object.entries(MARKETING_PATHS)) {
      if (!path.startsWith('/#')) continue;
      const sectionId = path.slice(2);
      expect(anchorTargets.has(sectionId), `${key} -> ${path}`).toBe(true);
    }
  });

  it('routes the trial CTA at the real booking stub, not an anchor', () => {
    expect(MARKETING_PATHS.trial).toBe('/trial');
  });
});

describe('SUBJECTS', () => {
  it('has one entry per subject with a positive tutor count', () => {
    expect(SUBJECTS).toHaveLength(6);
    for (const subject of SUBJECTS) {
      expect(subject.tutorCount).toBeGreaterThan(0);
      expect(subject.name.length).toBeGreaterThan(0);
    }
  });

  it('has no duplicate subject names', () => {
    const names = SUBJECTS.map((s) => s.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe('TUTORS', () => {
  it('only lists verified tutors with a rating in range', () => {
    for (const tutor of TUTORS) {
      expect(tutor.verified).toBe(true);
      expect(tutor.rating).toBeGreaterThan(0);
      expect(tutor.rating).toBeLessThanOrEqual(5);
      expect(tutor.subjects.length).toBeGreaterThan(0);
    }
  });
});

describe('STEPS and FEATURES sequencing', () => {
  it('numbers exactly four "how it works" steps', () => {
    expect(STEPS).toHaveLength(4);
  });
});

describe('TESTIMONIALS', () => {
  it('every testimonial has a quote, name, and role', () => {
    for (const testimonial of TESTIMONIALS) {
      expect(testimonial.quote.length).toBeGreaterThan(20);
      expect(testimonial.name.length).toBeGreaterThan(0);
      expect(testimonial.role.length).toBeGreaterThan(0);
    }
  });
});

describe('FAQ_ITEMS', () => {
  it('every question has a non-empty answer', () => {
    expect(FAQ_ITEMS.length).toBeGreaterThan(0);
    for (const item of FAQ_ITEMS) {
      expect(item.question.endsWith('?')).toBe(true);
      expect(item.answer.length).toBeGreaterThan(0);
    }
  });
});

describe('COUNTRIES', () => {
  it('lists the 8 markets Acadaim serves, with no duplicates', () => {
    expect(COUNTRIES).toHaveLength(8);
    expect(new Set(COUNTRIES).size).toBe(8);
  });
});
