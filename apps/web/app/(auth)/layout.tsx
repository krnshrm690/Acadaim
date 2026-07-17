import Link from 'next/link';
import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-surface-secondary)',
        padding: 'var(--space-4)',
      }}
    >
      <Link
        href="/"
        style={{
          font: 'var(--text-h3)',
          color: 'var(--text-primary)',
          textDecoration: 'none',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          marginBottom: 'var(--space-8)',
        }}
      >
        Acadaim
      </Link>
      <div style={{ width: '100%', maxWidth: 420 }}>{children}</div>
    </div>
  );
}
