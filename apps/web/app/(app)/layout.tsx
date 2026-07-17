import type { ReactNode } from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@acadaim/auth';
import { SignOutButton } from '@/components/SignOutButton';

/**
 * Role-scoped shell — Feature A3. Sidebar/TopBar wiring depends on knowing
 * which role's nav to render, which is still future dashboard work — this
 * layout only proves the session exists (Sprint 1.1 gates it via
 * middleware.ts) and gives a way to sign out.
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <div style={{ minHeight: '100dvh' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-4) var(--space-6)',
          borderBottom: '1px solid var(--border-default)',
        }}
      >
        <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
          {session?.user.email ? `Signed in as ${session.user.email}` : null}
        </span>
        <SignOutButton />
      </header>
      {children}
    </div>
  );
}
