'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'acadaim:saved-tutors';

function readSavedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * "Save Tutor" is mock-only (Sprint 1.4 constraint: no backend) — persisted
 * entirely in localStorage, scoped to this browser.
 */
export function useSavedTutors() {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    setSavedIds(readSavedIds());
  }, []);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((current) => {
      const next = current.includes(id)
        ? current.filter((saved) => saved !== id)
        : [...current, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private browsing, quota) — the toggle
        // still reflects in this session's state even if it can't persist.
      }
      return next;
    });
  }, []);

  return { savedIds, isSaved, toggleSave };
}
