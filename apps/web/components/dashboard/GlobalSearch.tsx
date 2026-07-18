'use client';

import { useEffect, useState } from 'react';
import { DsCommandPalette, DsIcon, type CommandPaletteGroup } from '@acadaim/design-system';

/**
 * Global mock search shell — Sprint 1.6, generalized in Sprint 1.7 so both
 * the Student and Tutor dashboards can reuse it (each builds its own
 * `groups`, since what's searchable and where it navigates differs per
 * role). DsCommandPalette (unlike DsSelect/DsRadio) already wires real
 * keyboard support (arrow keys, Enter, Escape) via its own window listener,
 * so it's used as-is here rather than rebuilt natively.
 */
export function GlobalSearch({
  groups,
  placeholder,
}: {
  groups: CommandPaletteGroup[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        className="dashboard-search-trigger"
        onClick={() => setOpen(true)}
        aria-label={placeholder}
      >
        <DsIcon name="search" size={18} />
        <span>Search…</span>
        <kbd>⌘K</kbd>
      </button>
      <DsCommandPalette
        open={open}
        onClose={() => setOpen(false)}
        groups={groups}
        placeholder={placeholder}
      />
    </>
  );
}
