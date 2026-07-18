import { pick, seededRandom } from '../../tutors/data';
import { TUTOR_STUDENTS } from './students';

/** Sprint 1.7 — mock reviews for the Tutor Dashboard's home and profile pages. */

export interface TutorReview {
  id: string;
  studentName: string;
  subject: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  date: string;
}

export interface RatingBreakdownEntry {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
}

const SEED = 68_214_450;
const RATING_POOL: Array<1 | 2 | 3 | 4 | 5> = [5, 5, 5, 4, 4, 4, 3, 5, 5, 4];

const COMMENT_TEMPLATES = [
  (subject: string) => `Really clear ${subject} explanations — I finally feel confident.`,
  (subject: string) => `Great ${subject} lessons, patient and well-structured.`,
  (subject: string) => `Helped me a lot with ${subject}. Would recommend to anyone.`,
  (subject: string) => `Solid ${subject} tutor, always prepared and on time.`,
  (subject: string) => `My ${subject} grades improved a lot after just a few lessons.`,
] as const;

function isoDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function buildReviews(): TutorReview[] {
  const rand = seededRandom(SEED);

  return RATING_POOL.map((rating, index) => {
    const student = pick(rand, TUTOR_STUDENTS);
    const subject = pick(rand, student.subjects);
    const commentTemplate = pick(rand, COMMENT_TEMPLATES);
    return {
      id: `review-${index + 1}`,
      studentName: student.name,
      subject,
      rating,
      comment: commentTemplate(subject),
      date: isoDateOffset(-(index * 9 + Math.floor(rand() * 5))),
    };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export const TUTOR_REVIEWS: TutorReview[] = buildReviews();

export function getReviews(): TutorReview[] {
  return TUTOR_REVIEWS;
}

export function getAverageRating(reviews: TutorReview[] = TUTOR_REVIEWS): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}

export function getRatingBreakdown(reviews: TutorReview[] = TUTOR_REVIEWS): RatingBreakdownEntry[] {
  return ([5, 4, 3, 2, 1] as const).map((stars) => ({
    stars,
    count: reviews.filter((review) => review.rating === stars).length,
  }));
}
