'use client';

import { DsAvatar } from '@acadaim/design-system';

/**
 * Sprint 1.7 — extracted from the Student dashboard's WelcomeHeader.tsx
 * (Sprint 1.6) so the Tutor dashboard can reuse the same avatar/greeting
 * layout with its own fallback name and subtitle.
 */
export function WelcomeHeader({
  name,
  subtitle,
  fallbackName,
}: {
  name: string;
  subtitle: string;
  fallbackName: string;
}) {
  const firstName = name.trim().split(' ')[0];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
      <DsAvatar name={name || fallbackName} size={56} />
      <div>
        <h1 style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: 0 }}>
          Welcome back{firstName ? `, ${firstName}` : ''}
        </h1>
        <p
          style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: '4px 0 0' }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
