import type { DashboardNavItem } from '@/components/dashboard/navItems';

export const TUTOR_NAV_ITEMS: DashboardNavItem[] = [
  { href: '/tutor', label: 'Dashboard', icon: 'layout-dashboard' },
  { href: '/tutor/schedule', label: 'Schedule', icon: 'calendar-check' },
  { href: '/tutor/students', label: 'Students', icon: 'users' },
  { href: '/tutor/earnings', label: 'Earnings', icon: 'wallet' },
  { href: '/tutor/profile', label: 'Profile', icon: 'user' },
];
