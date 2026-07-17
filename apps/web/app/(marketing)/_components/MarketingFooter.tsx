'use client';

import Link from 'next/link';
import { DsIcon } from '@acadaim/design-system';
import { MARKETING_PATHS } from './data';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      ['Subjects', MARKETING_PATHS.subjects],
      ['Become a Tutor', MARKETING_PATHS.becomeTutor],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', MARKETING_PATHS.home],
      ['Contact', MARKETING_PATHS.contact],
    ],
  },
  {
    title: 'Legal',
    links: [
      ['Privacy', MARKETING_PATHS.home],
      ['Terms', MARKETING_PATHS.home],
    ],
  },
] as const;

const SOCIAL_LINKS = [
  { icon: 'twitter', label: 'Acadaim on Twitter', href: 'https://twitter.com' },
  { icon: 'linkedin', label: 'Acadaim on LinkedIn', href: 'https://linkedin.com' },
  { icon: 'instagram', label: 'Acadaim on Instagram', href: 'https://instagram.com' },
  { icon: 'youtube', label: 'Acadaim on YouTube', href: 'https://youtube.com' },
] as const;

export function MarketingFooter() {
  return (
    <footer
      style={{
        background: 'var(--primary-900)',
        color: 'var(--text-inverse-secondary)',
        padding: '80px 0 40px',
      }}
    >
      <div className="wrap footer-grid">
        <div>
          <div
            style={{
              font: 'var(--text-h3)',
              color: 'white',
              marginBottom: 12,
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
            }}
          >
            Acadaim
          </div>
          <div style={{ font: 'var(--text-body-sm)', maxWidth: 240 }}>
            Aim Higher. Learn Smarter.
          </div>
          <ul style={{ display: 'flex', gap: 12, marginTop: 20, padding: 0, listStyle: 'none' }}>
            {SOCIAL_LINKS.map((social) => (
              <li key={social.icon}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.06)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <DsIcon name={social.icon} size={18} color="var(--neutral-300)" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <div style={{ font: 'var(--text-body-sm-medium)', color: 'white', marginBottom: 16 }}>
              {column.title}
            </div>
            <ul
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                padding: 0,
                listStyle: 'none',
              }}
            >
              {column.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    style={{
                      font: 'var(--text-body-sm)',
                      color: 'var(--text-inverse-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div
        className="wrap"
        style={{
          marginTop: 64,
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
