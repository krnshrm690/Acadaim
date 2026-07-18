import { z } from 'zod';
import { readJSON, writeJSON } from '@/lib/localStorageJSON';

/**
 * Sprint 1.7 — editable mock tutor profile. No backend: persisted entirely
 * in localStorage, same pattern as the Sprint 1.6 student profile
 * (../../dashboard/_lib/studentProfile.ts).
 */

export const TutorProfileSchema = z.object({
  headline: z.string().trim().min(1, 'Enter a headline.').max(120, 'Keep your headline under 120 characters.'),
  biography: z.string().trim().max(800, 'Keep your biography under 800 characters.'),
  teachingPhilosophy: z
    .string()
    .trim()
    .max(800, 'Keep your teaching philosophy under 800 characters.'),
  subjects: z.array(z.string()).min(1, 'Choose at least one subject.'),
  languages: z.array(z.string()).min(1, 'Choose at least one language.'),
  experienceYears: z.number().min(0, 'Experience can’t be negative.'),
  education: z.string().trim().max(200, 'Keep your education background under 200 characters.'),
  certifications: z.string().trim().max(500, 'Keep certifications under 500 characters.'),
  hourlyRate: z.number().min(0, 'Rate can’t be negative.'),
  responseTimeHours: z.number().min(0, 'Response time can’t be negative.'),
  availabilitySummary: z
    .string()
    .trim()
    .max(200, 'Keep the availability summary under 200 characters.'),
});
export type TutorProfile = z.infer<typeof TutorProfileSchema>;

const STORAGE_KEY = 'acadaim:tutor-profile';

export function readTutorProfile(): Partial<TutorProfile> | null {
  const parsed = readJSON<unknown>(STORAGE_KEY);
  return parsed && typeof parsed === 'object' ? (parsed as Partial<TutorProfile>) : null;
}

export function writeTutorProfile(profile: TutorProfile): void {
  writeJSON(STORAGE_KEY, profile);
}

export function buildDefaultProfile(): TutorProfile {
  return {
    headline: 'Experienced tutor ready to help you reach your goals',
    biography: '',
    teachingPhilosophy: '',
    subjects: ['Mathematics'],
    languages: ['English'],
    experienceYears: 1,
    education: '',
    certifications: '',
    hourlyRate: 25,
    responseTimeHours: 24,
    availabilitySummary: '',
  };
}
