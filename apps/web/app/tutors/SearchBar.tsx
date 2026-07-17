'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { DsButton, DsIcon, DsInput } from '@acadaim/design-system';

const DEBOUNCE_MS = 300;

export function SearchBar({
  value,
  onSearch,
}: {
  value: string;
  onSearch: (query: string) => void;
}) {
  const [local, setLocal] = useState(value);
  const onSearchRef = useRef(onSearch);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Keep the field in sync when the URL changes from outside this component
  // (e.g. "Reset filters"), without re-triggering the debounce below.
  useEffect(() => {
    setLocal(value);
  }, [value]);

  useEffect(() => {
    const id = setTimeout(() => onSearchRef.current(local), DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [local]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchRef.current(local);
  }

  return (
    <form
      role="search"
      aria-label="Search tutors"
      onSubmit={handleSubmit}
      style={{ display: 'flex', gap: 12 }}
    >
      <div style={{ flex: 1 }}>
        <DsInput
          type="search"
          aria-label="Search by tutor name, subject, or keyword"
          placeholder="Search by name, subject, or keyword…"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
        />
      </div>
      <DsButton type="submit" variant="primary" icon={<DsIcon name="search" size={18} />}>
        Search
      </DsButton>
    </form>
  );
}
