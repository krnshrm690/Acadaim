import { TUTORS, type Tutor } from '../../tutors/data';

/** Maps the saved-tutor IDs from Sprint 1.4's localStorage-backed favourites into full Tutor records. */
export function getFavouriteTutors(savedIds: string[]): Tutor[] {
  const idSet = new Set(savedIds);
  return TUTORS.filter((tutor) => idSet.has(tutor.id));
}
