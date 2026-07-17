import Link from 'next/link';
import type { ReactNode } from 'react';

export default function TutorsLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100dvh' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-4) var(--space-10)',
          borderBottom: '1px solid var(--border-default)',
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
          }}
        >
          Acadaim
        </Link>
        <Link
          href="/login"
          style={{
            font: 'var(--text-body-sm-medium)',
            color: 'var(--text-link)',
            textDecoration: 'none',
          }}
        >
          Log in
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
}
