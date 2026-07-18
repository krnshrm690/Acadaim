import { z } from 'zod';
import { readJSON, writeJSON } from '@/lib/localStorageJSON';

/**
 * Sprint 1.6 — editable mock student profile. No backend: persisted entirely
 * in localStorage, seeded from the authenticated session's name/email on
 * first visit.
 */

export const StudentProfileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  email: z.string().trim().email('Enter a valid email address.'),
  country: z.string().trim().min(1, 'Enter your country.'),
  timezone: z.string().trim().min(1, 'Choose your timezone.'),
  preferredLanguage: z.string().trim().min(1, 'Enter your preferred language.'),
  learningGoals: z.string().trim().max(300, 'Keep learning goals under 300 characters.'),
  educationLevel: z.string().trim().min(1, 'Choose your education level.'),
  biography: z.string().trim().max(500, 'Keep your biography under 500 characters.'),
});
export type StudentProfile = z.infer<typeof StudentProfileSchema>;

export const EDUCATION_LEVELS = [
  'Primary school',
  'Secondary school',
  'High school',
  'Undergraduate',
  'Postgraduate',
  'Professional / Adult learner',
] as const;

const STORAGE_KEY = 'acadaim:student-profile';

export function readStudentProfile(): Partial<StudentProfile> | null {
  const parsed = readJSON<unknown>(STORAGE_KEY);
  return parsed && typeof parsed === 'object' ? (parsed as Partial<StudentProfile>) : null;
}

export function writeStudentProfile(profile: StudentProfile): void {
  writeJSON(STORAGE_KEY, profile);
}

export function buildDefaultProfile(
  sessionName?: string | null,
  sessionEmail?: string | null,
): StudentProfile {
  return {
    name: sessionName ?? '',
    email: sessionEmail ?? '',
    country: '',
    timezone: 'UTC',
    preferredLanguage: 'English',
    learningGoals: '',
    educationLevel: EDUCATION_LEVELS[0],
    biography: '',
  };
}
