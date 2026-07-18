'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { DsBottomSheet, DsIcon } from '@acadaim/design-system';
import { SignOutButton } from '@/components/SignOutButton';
import { isNavItemActive, type DashboardNavItem } from './navItems';

export function MobileDrawer({
  open,
  onClose,
  navItems,
  homeHref,
}: {
  open: boolean;
  onClose: () => void;
  navItems: DashboardNavItem[];
  homeHref: string;
}) {
  const pathname = usePathname();

  // DsBottomSheet has no built-in Escape handling (see FiltersBottomSheet.tsx,
  // Sprint 1.3) — added here for the same reason.
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 80 }}>
      <DsBottomSheet open={open} title="Menu" onClose={onClose} snap={70}>
        <nav aria-label="Dashboard navigation">
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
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
                    onClick={onClose}
                  >
                    <DsIcon name={item.icon} size={20} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div style={{ marginTop: 'var(--space-6)' }}>
            <SignOutButton />
          </div>
        </nav>
      </DsBottomSheet>
    </div>
  );
}
