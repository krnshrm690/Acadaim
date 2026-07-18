'use client';

import { memo, type CSSProperties } from 'react';
import { DsCard, DsIcon, DsProgressBar } from '@acadaim/design-system';
import { EmptyCard } from '@/components/dashboard/EmptyCard';
import { formatSlotDate } from '../(booking)/book/_lib/format';
import type { RatingBreakdownEntry, TutorReview } from './_lib/reviews';

function StarRow({ rating, size }: { rating: number; size: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <DsIcon
          key={star}
          name="star"
          size={size}
          color={star <= Math.round(rating) ? 'var(--color-warning)' : 'var(--border-default)'}
        />
      ))}
    </div>
  );
}

function ReviewsSectionImpl({
  reviews,
  averageRating,
  breakdown,
}: {
  reviews: TutorReview[];
  averageRating: number;
  breakdown: RatingBreakdownEntry[];
}) {
  const maxCount = Math.max(1, ...breakdown.map((entry) => entry.count));

  return (
    <section aria-labelledby="reviews-heading">
      <h2
        id="reviews-heading"
        style={{ font: 'var(--text-h2)', color: 'var(--text-primary)', margin: '0 0 20px' }}
      >
        Reviews
      </h2>

      <div
        className="grid-auto"
        style={
          { '--grid-cols': 2, '--grid-cols-tablet': 1, '--grid-cols-mobile': 1 } as CSSProperties
        }
      >
        <DsCard>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{ font: 'var(--text-display-3)', color: 'var(--text-primary)' }}
              aria-label={`Average rating ${averageRating.toFixed(1)} out of 5`}
            >
              {averageRating.toFixed(1)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
              <StarRow rating={averageRating} size={18} />
            </div>
            <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
              Based on {reviews.length} review{reviews.length === 1 ? '' : 's'}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
            {breakdown.map((entry) => (
              <div key={entry.stars} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)', width: 44 }}>
                  {entry.stars} star
                </span>
                <div style={{ flex: 1 }}>
                  <DsProgressBar value={(entry.count / maxCount) * 100} />
                </div>
                <span
                  style={{
                    font: 'var(--text-caption)',
                    color: 'var(--text-secondary)',
                    width: 20,
                    textAlign: 'right',
                  }}
                >
                  {entry.count}
                </span>
              </div>
            ))}
          </div>
        </DsCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {reviews.length === 0 ? (
            <EmptyCard
              icon="star"
              title="No reviews yet"
              description="Reviews from your students will show up here."
            />
          ) : (
            reviews.slice(0, 4).map((review) => (
              <DsCard key={review.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <h3 style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-primary)', margin: 0 }}>
                    {review.studentName}
                  </h3>
                  <span style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                    {formatSlotDate(review.date)}
                  </span>
                </div>
                <div style={{ margin: '4px 0' }}>
                  <StarRow rating={review.rating} size={14} />
                </div>
                <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
                  {review.comment}
                </p>
              </DsCard>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export const ReviewsSection = memo(ReviewsSectionImpl);
