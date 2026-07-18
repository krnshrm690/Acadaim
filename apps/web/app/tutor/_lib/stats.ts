import { seededRandom } from '../../tutors/data';
import { getEarningsSummary } from './earnings';
import { getAverageRating, getReviews } from './reviews';
import { getSchedule, getUpcomingLessons } from './schedule';
import { getStudents } from './students';

/** Sprint 1.7 — Tutor Dashboard home "Quick statistics" row. */

export interface TutorQuickStats {
  upcomingLessons: number;
  totalStudents: number;
  completedLessons: number;
  monthlyEarnings: number;
  averageRating: number;
  responseRate: number;
}

const RESPONSE_RATE_SEED = 31_887_215;

export function getQuickStats(): TutorQuickStats {
  const schedule = getSchedule();
  const rand = seededRandom(RESPONSE_RATE_SEED);

  return {
    upcomingLessons: getUpcomingLessons(schedule).length,
    totalStudents: getStudents().length,
    completedLessons: schedule.filter((lesson) => lesson.status === 'completed').length,
    monthlyEarnings: getEarningsSummary().thisMonth,
    averageRating: getAverageRating(getReviews()),
    responseRate: 90 + Math.floor(rand() * 10),
  };
}
