import type { DashboardNavItem } from '@/components/dashboard/navItems';

export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { href: '/dashboard/bookings', label: 'My Bookings', icon: 'calendar-check' },
  { href: '/dashboard/favourites', label: 'Favourite Tutors', icon: 'heart' },
  { href: '/dashboard/profile', label: 'Profile', icon: 'user' },
];
