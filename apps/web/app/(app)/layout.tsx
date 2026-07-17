import type { ReactNode } from 'react';

/**
 * Role-scoped shell — Feature A3. Sidebar/TopBar wiring depends on a real
 * session (Epic B) to know which role's nav to render, so this layout is
 * structural only until then.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return <div style={{ minHeight: '100dvh' }}>{children}</div>;
}
