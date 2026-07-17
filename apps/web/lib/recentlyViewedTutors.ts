/**
 * Sprint 1.6 — shared between the tutor profile page (Sprint 1.4, which
 * records a view) and the student dashboard (which reads the history).
 * Mock only: localStorage, capped to the most recent N tutors, most-recent
 * first, de-duplicated so revisiting a tutor moves them back to the front.
 */

const STORAGE_KEY = 'acadaim:recently-viewed-tutors';
const MAX_ENTRIES = 10;

export function recordTutorView(tutorId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = readRecentlyViewedIds();
    const next = [tutorId, ...existing.filter((id) => id !== tutorId)].slice(0, MAX_ENTRIES);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private browsing, quota) — browsing still
    // works, it just won't be remembered for the dashboard.
  }
}

export function readRecentlyViewedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}
