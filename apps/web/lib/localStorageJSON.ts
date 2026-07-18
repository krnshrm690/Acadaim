/**
 * Sprint 1.7 — extracted from the read/write-with-try/catch pattern repeated
 * across studentProfile.ts, bookingStorage.ts (Sprint 1.5/1.6), and now
 * reused for the Tutor dashboard's profile/availability persistence.
 */

export function readJSON<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeJSON<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private browsing, quota) — the change
    // still applies in-session even if it can't persist across a refresh.
  }
}

export function removeJSON(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // No-op — nothing to clean up if storage isn't available.
  }
}
