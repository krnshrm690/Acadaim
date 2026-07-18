'use client';

import { useState, type ReactNode } from 'react';
import type { CommandPaletteGroup } from '@acadaim/design-system';
import { MobileDrawer } from './MobileDrawer';
import type { DashboardNavItem } from './navItems';
import type { DashboardNotification } from './notifications';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

/**
 * Shared shell for both the Student (`/dashboard`) and Tutor (`/tutor`)
 * dashboards — Sprint 1.6 built this for students only; Sprint 1.7
 * generalized it via props so the two role-specific dashboards don't
 * duplicate the sidebar/topbar/drawer/search/notifications chrome.
 */
export function DashboardShell({
  navItems,
  homeHref,
  searchGroups,
  searchPlaceholder,
  notifications,
  children,
}: {
  navItems: DashboardNavItem[];
  homeHref: string;
  searchGroups: CommandPaletteGroup[];
  searchPlaceholder: string;
  notifications: DashboardNotification[];
  children: ReactNode;
}) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <div className="dashboard-shell">
      <Sidebar navItems={navItems} homeHref={homeHref} />
      <div className="dashboard-main">
        <TopBar
          onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
          searchGroups={searchGroups}
          searchPlaceholder={searchPlaceholder}
          notifications={notifications}
        />
        <main id="dashboard-content" className="dashboard-content">
          {children}
        </main>
      </div>
      <MobileDrawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        navItems={navItems}
        homeHref={homeHref}
      />
    </div>
  );
}
