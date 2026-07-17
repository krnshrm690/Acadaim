'use client';

import { DsIcon } from '@acadaim/design-system';
import type { TutorProfile } from './profileData';

const SLOT_LABELS = ['Morning', 'Afternoon', 'Evening'] as const;

export function AvailabilitySection({ profile }: { profile: TutorProfile }) {
  return (
    <section
      aria-labelledby="availability-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="availability-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Weekly availability
      </h2>
      <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
        A typical week — mock schedule for illustration only. Exact times are confirmed when
        booking.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 480 }}>
          <caption
            style={{
              position: 'absolute',
              width: 1,
              height: 1,
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
            }}
          >
            {profile.name}&apos;s typical weekly availability by day and time of day
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                style={{
                  padding: 8,
                  textAlign: 'left',
                  font: 'var(--text-body-sm-medium)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="sr-only-label">Time of day</span>
              </th>
              {profile.weeklyAvailability.map((day) => (
                <th
                  key={day.day}
                  scope="col"
                  style={{
                    padding: 8,
                    textAlign: 'center',
                    font: 'var(--text-body-sm-medium)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {day.day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SLOT_LABELS.map((slotLabel, slotIndex) => (
              <tr key={slotLabel}>
                <th
                  scope="row"
                  style={{
                    padding: 8,
                    textAlign: 'left',
                    font: 'var(--text-body-sm)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {slotLabel}
                </th>
                {profile.weeklyAvailability.map((day) => {
                  const slot = day.slots[slotIndex];
                  const available = slot?.available ?? false;
                  return (
                    <td key={day.day} style={{ padding: 8, textAlign: 'center' }}>
                      {available ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: 'var(--bg-accent-subtle)',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <DsIcon name="check" size={16} color="var(--brand-accent)" />
                          <span className="sr-only-label">Available {slotLabel.toLowerCase()}</span>
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          style={{
                            display: 'inline-block',
                            width: 32,
                            height: 32,
                            borderRadius: 8,
                            background: 'var(--bg-surface)',
                          }}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
