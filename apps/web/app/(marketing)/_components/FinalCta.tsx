'use client';

import Link from 'next/link';
import { DsButton, DsIcon } from '@acadaim/design-system';
import { Section } from './Section';
import { MARKETING_PATHS } from './data';

export function FinalCta() {
  return (
    <Section pad={96}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 'var(--radius-card)',
          background: 'var(--primary-900)',
          padding: '72px 56px',
          textAlign: 'center',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -120,
            right: -80,
            width: 380,
            height: 380,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16,185,129,0.22), transparent 70%)',
          }}
        />
        <div style={{ position: 'relative' }}>
          <h2
            style={{
              font: 'var(--text-display-3)',
              color: 'white',
              letterSpacing: 'var(--letter-spacing-tight)',
              margin: '0 0 16px',
            }}
          >
            Aim higher. Learn smarter.
          </h2>
          <p
            style={{
              font: 'var(--text-body-lg)',
              color: 'var(--text-inverse-secondary)',
              maxWidth: 520,
              margin: '0 auto 32px',
            }}
          >
            Create your free account today. No card required — meet a verified tutor and see the
            difference.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={MARKETING_PATHS.signup} style={{ textDecoration: 'none' }}>
              <DsButton
                variant="accent"
                size="lg"
                icon={<DsIcon name="arrow-right" size={18} />}
                iconPosition="right"
              >
                Create Free Account
              </DsButton>
            </Link>
            <Link href={MARKETING_PATHS.trial} style={{ textDecoration: 'none' }}>
              <DsButton
                variant="outline"
                size="lg"
                style={{
                  color: 'var(--text-inverse)',
                  borderColor: 'var(--border-inverse-subtle)',
                }}
              >
                Book a Free Trial
              </DsButton>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
