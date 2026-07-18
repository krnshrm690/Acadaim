'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DsIcon, DsIconButton } from '@acadaim/design-system';
import { SignOutButton } from '@/components/SignOutButton';
import { isNavItemActive, type DashboardNavItem } from './navItems';
import { useSidebarCollapsed } from './useSidebarCollapsed';

export function Sidebar({
  navItems,
  homeHref,
}: {
  navItems: DashboardNavItem[];
  homeHref: string;
}) {
  const pathname = usePathname();
  const { collapsed, toggleCollapsed } = useSidebarCollapsed();

  return (
    <nav
      className="dashboard-sidebar"
      data-collapsed={collapsed || undefined}
      aria-label="Dashboard navigation"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          padding: 'var(--space-4)',
        }}
      >
        {!collapsed && (
          <Link
            href={homeHref}
            style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', textDecoration: 'none' }}
          >
            Acadaim
          </Link>
        )}
        <DsIconButton
          icon={<DsIcon name={collapsed ? 'chevrons-right' : 'chevrons-left'} size={18} />}
          label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          variant="ghost"
          onClick={toggleCollapsed}
        />
      </div>

      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 'var(--space-2)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          flex: 1,
        }}
      >
        {navItems.map((item) => {
          const active = isNavItemActive(pathname, item.href, homeHref);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="dashboard-nav-link"
                data-active={active || undefined}
                aria-current={active ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
              >
                <DsIcon name={item.icon} size={20} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>

      <div
        style={{
          padding: 'var(--space-4)',
          display: 'flex',
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <SignOutButton />
      </div>
    </nav>
  );
}
