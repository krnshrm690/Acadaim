'use client';

import { DsIcon, DsIconButton } from '@acadaim/design-system';
import { GlobalSearch } from './GlobalSearch';
import { NotificationsPanel } from './NotificationsPanel';

export function TopBar({ onOpenMobileDrawer }: { onOpenMobileDrawer: () => void }) {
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
        <GlobalSearch />
      </div>
      <NotificationsPanel />
    </header>
  );
}
