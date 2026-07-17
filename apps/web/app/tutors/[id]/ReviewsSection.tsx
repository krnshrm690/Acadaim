'use client';

import type { CSSProperties } from 'react';
import { DsCard, DsIcon } from '@acadaim/design-system';
import type { TutorProfile } from './profileData';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function ReviewsSection({ profile }: { profile: TutorProfile }) {
  return (
    <section
      aria-labelledby="reviews-heading"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      <h2
        id="reviews-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: 0 }}
      >
        Student reviews
      </h2>
      <div
        className="grid-auto"
        style={{ '--grid-cols': 2, '--grid-cols-tablet': 2 } as CSSProperties}
      >
        {profile.studentReviews.map((review) => (
          <DsCard key={review.id}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ font: 'var(--text-body-md-medium)', color: 'var(--text-primary)' }}>
                    {review.studentName}
                  </div>
                  <div style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                    {review.country} · <time dateTime={review.date}>{formatDate(review.date)}</time>
                  </div>
                </div>
                <span
                  aria-label={`Rated ${review.rating} out of 5`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0 }}
                >
                  <DsIcon name="star" size={16} color="var(--color-warning)" />
                  <strong
                    style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-primary)' }}
                  >
                    {review.rating}
                  </strong>
                </span>
              </div>
              <p style={{ font: 'var(--text-body-md)', color: 'var(--text-secondary)', margin: 0 }}>
                {review.comment}
              </p>
            </div>
          </DsCard>
        ))}
      </div>
    </section>
  );
}
