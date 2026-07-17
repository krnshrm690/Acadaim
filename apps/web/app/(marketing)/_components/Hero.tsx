'use client';

import Link from 'next/link';
import { DsButton, DsCard, DsIcon, DsNavbar } from '@acadaim/design-system';
import { MARKETING_PATHS } from './data';

const NAV_LINKS = [
  { label: 'Subjects', href: MARKETING_PATHS.subjects },
  { label: 'Tutors', href: MARKETING_PATHS.tutors },
  { label: 'Pricing', href: MARKETING_PATHS.pricing },
  { label: 'About', href: MARKETING_PATHS.about },
];

export function Hero() {
  return (
    <section style={{ position: 'relative', background: 'var(--primary-900)', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -160,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.28), transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -200,
          left: -140,
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.16), transparent 70%)',
        }}
      />
      <DsNavbar
        transparent
        logo={
          <Link
            href={MARKETING_PATHS.home}
            style={{ font: 'var(--text-h3)', color: '#fff', textDecoration: 'none', fontFamily: 'var(--font-display)', fontWeight: 700 }}
          >
            Acadaim
          </Link>
        }
        links={NAV_LINKS}
        cta={
          <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
            <DsButton variant="accent" size="sm">
              Book Trial
            </DsButton>
          </Link>
        }
      />
      <div
        className="wrap"
        style={{
          position: 'relative',
          paddingTop: 168,
          paddingBottom: 112,
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: 64,
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
              marginBottom: 28,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--brand-accent)' }} />
            <span style={{ font: 'var(--text-caption)', color: 'rgba(255,255,255,0.85)' }}>
              Trusted by learners in 8 countries
            </span>
          </div>
          <h1
            style={{
              font: 'var(--text-display-1)',
              color: 'white',
              letterSpacing: 'var(--letter-spacing-tight)',
              margin: '0 0 24px',
            }}
          >
            Aim higher.
            <br />
            Learn smarter.
          </h1>
          <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-inverse-secondary)', maxWidth: 500, margin: '0 0 40px' }}>
            Premium 1-on-1 tutoring with verified experts, wherever you are. Built for students who want to
            achieve — and parents who need to trust.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
              <DsButton variant="accent" size="lg" icon={<DsIcon name="arrow-right" size={18} />} iconPosition="right">
                Book Free Trial
              </DsButton>
            </Link>
            <Link href={MARKETING_PATHS.subjects} style={{ textDecoration: 'none' }}>
              <DsButton variant="outline" size="lg" style={{ color: 'var(--text-inverse)', borderColor: 'var(--border-inverse-subtle)' }}>
                Explore Subjects
              </DsButton>
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 36, flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)' }}>
              <DsIcon name="check" size={16} color="var(--brand-accent)" />
              No payment for your first lesson
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)' }}>
              <DsIcon name="check" size={16} color="var(--brand-accent)" />
              Cancel anytime
            </span>
          </div>
        </div>
        <DsCard style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span style={{ font: 'var(--text-overline)', color: 'var(--secondary-200)' }}>NEXT LESSON</span>
            <span style={{ font: 'var(--text-h2)', color: 'white' }}>Calculus · Elena Petrova</span>
            <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)' }}>
              Today, 4:00 PM — shared whiteboard, saved notes and recording included.
            </span>
          </div>
        </DsCard>
      </div>
    </section>
  );
}
