'use client';

import { DsPagination } from '@acadaim/design-system';

export function TutorsPagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Tutor results pages"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        marginTop: 40,
      }}
    >
      <DsPagination page={page} totalPages={totalPages} onChange={onChange} />
      <span style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
        Page {page} of {totalPages}
      </span>
    </nav>
  );
}
