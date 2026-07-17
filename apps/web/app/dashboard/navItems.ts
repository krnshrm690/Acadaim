export interface DashboardNavItem {
  href: string;
  label: string;
  icon: string;
}

export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { href: '/dashboard/bookings', label: 'My Bookings', icon: 'calendar-check' },
  { href: '/dashboard/favourites', label: 'Favourite Tutors', icon: 'heart' },
  { href: '/dashboard/profile', label: 'Profile', icon: 'user' },
];

export function isNavItemActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  return href === '/dashboard' ? pathname === href : pathname.startsWith(href);
}
