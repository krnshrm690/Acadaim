/**
 * Sprint 1.7 — extracted from apps/web/app/dashboard/navItems.ts (Sprint 1.6)
 * so the Student and Tutor dashboards can share one nav-item shape and
 * active-link helper instead of each defining their own.
 */
export interface DashboardNavItem {
  href: string;
  label: string;
  icon: string;
}

/**
 * `homeHref` (e.g. `/dashboard` or `/tutor`) only matches exactly — otherwise
 * it would stay "active" while browsing any of its own sub-routes.
 */
export function isNavItemActive(pathname: string | null, href: string, homeHref: string): boolean {
  if (!pathname) return false;
  if (href === homeHref) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
