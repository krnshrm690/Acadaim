'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import { DsInput } from '@acadaim/design-system';
import { EmptyCard } from '@/components/dashboard/EmptyCard';
import { filterStudents, getStudents, type StudentStatus } from '../_lib/students';
import { StudentCard } from '../StudentCard';

const STATUS_OPTIONS: Array<{ value: StudentStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All students' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'archived', label: 'Archived' },
];

export function StudentsPageClient() {
  const students = useMemo(() => getStudents(), []);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StudentStatus | 'all'>('all');

  const filtered = useMemo(
    () => filterStudents(students, status, query),
    [students, status, query],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <h1
          style={{ font: 'var(--text-display-4)', color: 'var(--text-primary)', margin: '0 0 8px' }}
        >
          Students
        </h1>
        <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
          Everyone you&apos;ve taught, with their progress at a glance.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 260px' }}>
          <DsInput
            type="search"
            aria-label="Search students by name or subject"
            placeholder="Search by name or subject…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field-group" style={{ width: 200 }}>
          <label className="field-label" htmlFor="students-status-filter">
            Filter by status
          </label>
          <select
            id="students-status-filter"
            className="field-select"
            value={status}
            onChange={(e) => setStatus(e.target.value as StudentStatus | 'all')}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyCard
          icon="users"
          title="No students match your search"
          description="Try a different name, subject, or status filter."
        />
      ) : (
        <div
          className="grid-auto"
          style={
            { '--grid-cols': 3, '--grid-cols-tablet': 2, '--grid-cols-mobile': 1 } as CSSProperties
          }
        >
          {filtered.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </div>
  );
}
