import { TUTORS, type Tutor } from '../../tutors/data';

/**
 * Simple, deterministic "recommended" heuristic: highest-rated tutors the
 * student hasn't already favourited or viewed. No real personalization —
 * mocked data only, per Sprint 1.6 scope.
 */
export function getRecommendedTutors(excludeIds: string[], count = 4): Tutor[] {
  const idSet = new Set(excludeIds);
  const candidates = TUTORS.filter((tutor) => !idSet.has(tutor.id));
  return [...candidates]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, count);
}
