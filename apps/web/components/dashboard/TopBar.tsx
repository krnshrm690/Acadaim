'use client';

import { DsIcon, DsIconButton, type CommandPaletteGroup } from '@acadaim/design-system';
import { GlobalSearch } from './GlobalSearch';
import { NotificationsPanel } from './NotificationsPanel';
import type { DashboardNotification } from './notifications';

export function TopBar({
  onOpenMobileDrawer,
  searchGroups,
  searchPlaceholder,
  notifications,
}: {
  onOpenMobileDrawer: () => void;
  searchGroups: CommandPaletteGroup[];
  searchPlaceholder: string;
  notifications: DashboardNotification[];
}) {
  return (
    <header className="dashboard-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="dashboard-mobile-trigger">
          <DsIconButton
            icon={<DsIcon name="menu" size={20} />}
            label="Open navigation menu"
            variant="ghost"
            onClick={onOpenMobileDrawer}
          />
        </div>
        <GlobalSearch groups={searchGroups} placeholder={searchPlaceholder} />
      </div>
      <NotificationsPanel notifications={notifications} />
    </header>
  );
}
