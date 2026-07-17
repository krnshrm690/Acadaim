'use client';

import { DsAvatar } from '@acadaim/design-system';

export function WelcomeHeader({ name }: { name: string }) {
  const firstName = name.trim().split(' ')[0];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
      <DsAvatar name={name || 'Student'} size={56} />
      <div>
        <h1 style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: 0 }}>
          Welcome back{firstName ? `, ${firstName}` : ''}
        </h1>
        <p
          style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: '4px 0 0' }}
        >
          Here&apos;s what&apos;s happening with your learning.
        </p>
      </div>
    </div>
  );
}
