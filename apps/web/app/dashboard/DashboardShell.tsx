'use client';

import { useState, type ReactNode } from 'react';
import { MobileDrawer } from './MobileDrawer';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <div className="dashboard-shell">
      <Sidebar />
      <div className="dashboard-main">
        <TopBar onOpenMobileDrawer={() => setMobileDrawerOpen(true)} />
        <main id="dashboard-content" className="dashboard-content">
          {children}
        </main>
      </div>
      <MobileDrawer open={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />
    </div>
  );
}
