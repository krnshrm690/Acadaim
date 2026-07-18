'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'acadaim:dashboard-sidebar-collapsed';

/**
 * Desktop sidebar collapse state — mock UI preference, persisted in
 * localStorage. Sprint 1.7 — shared between the Student and Tutor
 * dashboards (one visual preference, not per-role).
 */
export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(STORAGE_KEY) === 'true');
    } catch {
      // Storage can be unavailable (private browsing, quota) — default to expanded.
    }
  }, []);

  const toggleCollapsed = useCallback(() => {
    setCollapsed((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Toggle still reflects in this session's state even if it can't persist.
      }
      return next;
    });
  }, []);

  return { collapsed, toggleCollapsed };
}
