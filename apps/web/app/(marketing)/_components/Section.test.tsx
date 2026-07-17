import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Section, SectionHead } from './Section';

afterEach(cleanup);

describe('Section', () => {
  it('applies the given id and background to the section element', () => {
    render(
      <Section id="pricing" bg="var(--bg-surface)">
        <p>content</p>
      </Section>,
    );

    const section = document.getElementById('pricing');
    expect(section).not.toBeNull();
    expect(section).toHaveStyle({ background: 'var(--bg-surface)' });
  });

  it('converts the pad prop into vertical padding', () => {
    render(<Section pad={64}>content</Section>);
    const section = screen.getByText('content').closest('section');
    expect(section).toHaveStyle({ padding: '64px 0' });
  });

  it('wraps children in the max-width .wrap container', () => {
    render(
      <Section>
        <p>Book a free trial</p>
      </Section>,
    );
    expect(screen.getByText('Book a free trial').closest('.wrap')).not.toBeNull();
  });
});

describe('SectionHead', () => {
  it('renders the title as an h2 and the optional overline/sub', () => {
    render(<SectionHead overline="SUBJECTS" title="Explore what you want to master" sub="Find a tutor in minutes." />);

    expect(screen.getByRole('heading', { level: 2, name: 'Explore what you want to master' })).toBeInTheDocument();
    expect(screen.getByText('SUBJECTS')).toBeInTheDocument();
    expect(screen.getByText('Find a tutor in minutes.')).toBeInTheDocument();
  });

  it('omits the overline and sub paragraph when not provided', () => {
    render(<SectionHead title="Questions, answered" />);

    expect(screen.getByRole('heading', { level: 2, name: 'Questions, answered' })).toBeInTheDocument();
    expect(screen.queryByText('SUBJECTS')).not.toBeInTheDocument();
  });

  it('center-aligns the heading block when center is set', () => {
    render(<SectionHead title="Progress families can feel" center />);
    const heading = screen.getByRole('heading', { name: 'Progress families can feel' });
    expect(heading.parentElement).toHaveStyle({ textAlign: 'center', marginLeft: 'auto' });
  });
});
