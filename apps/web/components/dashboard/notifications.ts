/**
 * Sprint 1.7 — shared notification shape. Each role's own `_lib/notifications.ts`
 * builds its own mock list (different content per role), but both render
 * through the same `NotificationsPanel`. The icon is data-driven (chosen by
 * each role's builder) so the panel itself doesn't need a role-specific
 * type→icon lookup.
 */
export interface DashboardNotification {
  id: string;
  icon: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}
