'use client';

import type { ReactNode } from 'react';

export function AuthAlert({ tone, children }: { tone: 'danger' | 'success'; children: ReactNode }) {
  const isDanger = tone === 'danger';
  return (
    <div
      role={isDanger ? 'alert' : 'status'}
      style={{
        background: isDanger ? 'var(--color-danger-bg)' : 'var(--color-success-bg)',
        color: isDanger ? 'var(--danger-700)' : 'var(--success-700)',
        border: `1px solid ${isDanger ? 'var(--danger-500)' : 'var(--success-500)'}`,
        borderRadius: 'var(--radius-sm)',
        padding: 'var(--space-3) var(--space-4)',
        font: 'var(--text-body-sm)',
        marginBottom: 'var(--space-4)',
      }}
    >
      {children}
    </div>
  );
}
