'use client';

import Link from 'next/link';
import { DsIcon } from '@acadaim/design-system';
import { MARKETING_PATHS } from './data';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      ['Subjects', MARKETING_PATHS.subjects],
      ['Tutors', MARKETING_PATHS.tutors],
      ['Pricing', MARKETING_PATHS.pricing],
    ],
  },
  {
    title: 'Learn',
    links: [
      ['Resources', MARKETING_PATHS.resources],
      ['Book a trial', MARKETING_PATHS.trial],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', MARKETING_PATHS.about],
      ['Contact', MARKETING_PATHS.contact],
    ],
  },
] as const;

export function MarketingFooter() {
  return (
    <footer style={{ background: 'var(--primary-900)', color: 'var(--text-inverse-secondary)', padding: '80px 40px 40px' }}>
      <div style={{ maxWidth: 'var(--grid-max-width)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.5fr repeat(3, 1fr)', gap: 32 }}>
        <div>
          <div style={{ font: 'var(--text-h3)', color: 'white', marginBottom: 12, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Acadaim
          </div>
          <div style={{ font: 'var(--text-body-sm)', maxWidth: 240 }}>Aim Higher. Learn Smarter.</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            {['send', 'rss', 'mail', 'link'].map((iconName) => (
              <span
                key={iconName}
                style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.06)', display: 'grid', placeItems: 'center' }}
              >
                <DsIcon name={iconName} size={18} color="var(--neutral-300)" />
              </span>
            ))}
          </div>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <div style={{ font: 'var(--text-body-sm-medium)', color: 'white', marginBottom: 16 }}>{column.title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {column.links.map(([label, href]) => (
                <Link key={label} href={href} style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-secondary)', textDecoration: 'none' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          maxWidth: 'var(--grid-max-width)',
          margin: '64px auto 0',
          paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          font: 'var(--text-caption)',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span>© 2026 Acadaim. All rights reserved.</span>
        <span>Serving the US, Canada, UK, Australia, New Zealand, Singapore, UAE and India.</span>
      </div>
    </footer>
  );
}
