'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { DsButton, DsCard } from '@acadaim/design-system';
import { AuthAlert } from '../(auth)/AuthAlert';
import {
  DAYS,
  readAvailability,
  TIME_BLOCKS,
  toggleSlot,
  writeAvailability,
  type WeeklyAvailability,
} from './_lib/availability';

/** Weekly availability editor — mock only, persisted locally, no real calendar. */
export function AvailabilityEditor() {
  const [availability, setAvailability] = useState<WeeklyAvailability | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setAvailability(readAvailability());
  }, []);

  function handleToggle(day: (typeof DAYS)[number]['key'], block: (typeof TIME_BLOCKS)[number]['key']) {
    setAvailability((current) => (current ? toggleSlot(current, day, block) : current));
    setSaved(false);
  }

  function handleSave() {
    if (!availability) return;
    writeAvailability(availability);
    setSaved(true);
  }

  if (!availability) return null;

  return (
    <section aria-labelledby="availability-heading">
      <h2
        id="availability-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 8px' }}
      >
        Availability
      </h2>
      <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: '0 0 20px' }}>
        Let students know when you&apos;re generally free to teach. Mock only — this doesn&apos;t
        sync to a real calendar.
      </p>

      {saved ? <AuthAlert tone="success">Availability saved.</AuthAlert> : null}

      <DsCard>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <caption className="sr-only-label">Weekly availability</caption>
            <thead>
              <tr>
                <th scope="col" style={headerCellStyle}>
                  Day
                </th>
                {TIME_BLOCKS.map((block) => (
                  <th key={block.key} scope="col" style={{ ...headerCellStyle, textAlign: 'center' }}>
                    {block.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day.key} style={{ borderTop: '1px solid var(--border-default)' }}>
                  <th scope="row" style={{ ...cellStyle, fontWeight: 500 }}>
                    {day.label}
                  </th>
                  {TIME_BLOCKS.map((block) => (
                    <td key={block.key} style={{ ...cellStyle, textAlign: 'center' }}>
                      <label
                        className="field-checkbox-row"
                        style={{ justifyContent: 'center', gap: 0 }}
                      >
                        <input
                          type="checkbox"
                          checked={availability[day.key][block.key]}
                          onChange={() => handleToggle(day.key, block.key)}
                        />
                        <span className="sr-only-label">
                          {day.label} {block.label.toLowerCase()}
                        </span>
                      </label>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 20 }}>
          <DsButton variant="accent" onClick={handleSave}>
            Save availability
          </DsButton>
        </div>
      </DsCard>
    </section>
  );
}

const headerCellStyle: CSSProperties = {
  textAlign: 'left',
  padding: '8px',
  font: 'var(--text-caption)',
  color: 'var(--text-secondary)',
};

const cellStyle: CSSProperties = {
  textAlign: 'left',
  padding: '8px',
  font: 'var(--text-body-sm)',
  color: 'var(--text-primary)',
};
