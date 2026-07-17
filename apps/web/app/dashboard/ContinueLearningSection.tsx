'use client';

import Link from 'next/link';
import { memo, useMemo, type CSSProperties } from 'react';
import { DsAvatar, DsButton, DsCard, DsEmptyState, DsIcon } from '@acadaim/design-system';
import type { DashboardBooking } from './_lib/bookingsData';

interface ContinueItem {
  tutorId: string;
  tutorName: string;
  subjects: string[];
  lessonCount: number;
}

function buildContinueItems(bookings: DashboardBooking[]): ContinueItem[] {
  const byTutor = new Map<string, ContinueItem>();

  for (const booking of bookings) {
    if (booking.status === 'cancelled') continue;
    const existing = byTutor.get(booking.tutorId);
    if (existing) {
      if (!existing.subjects.includes(booking.subject)) existing.subjects.push(booking.subject);
      existing.lessonCount += 1;
    } else {
      byTutor.set(booking.tutorId, {
        tutorId: booking.tutorId,
        tutorName: booking.tutorName,
        subjects: [booking.subject],
        lessonCount: 1,
      });
    }
  }

  return [...byTutor.values()].sort((a, b) => b.lessonCount - a.lessonCount).slice(0, 4);
}

function ContinueLearningSectionImpl({ bookings }: { bookings: DashboardBooking[] }) {
  const items = useMemo(() => buildContinueItems(bookings), [bookings]);

  return (
    <section aria-labelledby="continue-learning-heading">
      <h2
        id="continue-learning-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Continue learning
      </h2>

      {items.length === 0 ? (
        <DsCard>
          <DsEmptyState
            icon={<DsIcon name="book-open" size={24} />}
            title="Nothing to continue yet"
            description="Once you've booked a lesson, you'll see your tutors here."
          />
        </DsCard>
      ) : (
        <div
          className="grid-auto"
          style={
            { '--grid-cols': 4, '--grid-cols-tablet': 2, '--grid-cols-mobile': 1 } as CSSProperties
          }
        >
          {items.map((item) => (
            <DsCard key={item.tutorId}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <DsAvatar name={item.tutorName} size={40} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{ font: 'var(--text-body-md-medium)', color: 'var(--text-primary)' }}
                    >
                      {item.tutorName}
                    </div>
                    <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                      {item.subjects.join(', ')}
                    </div>
                  </div>
                </div>
                <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                  {item.lessonCount} {item.lessonCount === 1 ? 'lesson' : 'lessons'} together
                </div>
                <Link href={`/tutors/${item.tutorId}`} style={{ textDecoration: 'none' }}>
                  <DsButton variant="outline" size="sm" fullWidth>
                    Continue
                  </DsButton>
                </Link>
              </div>
            </DsCard>
          ))}
        </div>
      )}
    </section>
  );
}

export const ContinueLearningSection = memo(ContinueLearningSectionImpl);
