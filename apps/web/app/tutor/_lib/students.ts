import { COUNTRIES, pick, pickMany, seededRandom, SUBJECTS } from '../../tutors/data';

/**
 * Sprint 1.7 — mock student roster for the Tutor Dashboard. No backend: a
 * small, seeded (not Math.random/Date.now) set of students so the roster is
 * varied but reproducible between renders, same approach as the Sprint 1.3
 * tutor catalog (../../tutors/data.ts).
 */

export type StudentStatus = 'active' | 'completed' | 'archived';
export type PlanTier = 'Trial' | 'Single Lessons' | 'Weekly Package' | 'Intensive Package';

export interface TutorStudent {
  id: string;
  name: string;
  subjects: string[];
  country: string;
  plan: PlanTier;
  completedLessons: number;
  lastLessonDate: string;
  progress: number;
  status: StudentStatus;
  enrolledSince: string;
  notes: string;
}

const PLANS: PlanTier[] = ['Trial', 'Single Lessons', 'Weekly Package', 'Intensive Package'];
const STATUS_POOL: StudentStatus[] = ['active', 'active', 'active', 'completed', 'archived'];

const NOTE_TEMPLATES = [
  (subject: string) => `Working steadily towards a ${subject} exam goal.`,
  (subject: string) => `Prefers worked examples when learning ${subject}.`,
  (subject: string) => `Confident with ${subject} basics, focusing on advanced topics now.`,
  (subject: string) => `New to ${subject} — building foundational skills.`,
] as const;

const STUDENT_NAMES = [
  'Nora Bergström',
  'Yusuf Demir',
  'Camille Dubois',
  'Arjun Nair',
  'Freya Nielsen',
  'Leo Rossi',
  'Aaliyah Brooks',
  'Matteo Bianchi',
  'Sana Malik',
  'Theo Van Dijk',
  'Ines Alves',
  'Kofi Boateng',
  'Marta Kowalczyk',
  'Ryo Yamamoto',
] as const;

const SEED = 41_902_207;

function isoDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function buildStudents(): TutorStudent[] {
  const rand = seededRandom(SEED);

  return STUDENT_NAMES.map((name, index) => {
    const subjectCount = rand() > 0.6 ? 2 : 1;
    const subjects = pickMany(rand, SUBJECTS, subjectCount);
    const country = pick(rand, COUNTRIES);
    const plan = pick(rand, PLANS);
    const completedLessons = Math.floor(rand() * 42);
    const lastLessonDate = isoDateOffset(-Math.floor(rand() * 45));
    const progress = Math.min(100, Math.round(rand() * 100));
    const status = pick(rand, STATUS_POOL);
    const enrolledSince = isoDateOffset(-(90 + Math.floor(rand() * 360)));
    const noteTemplate = pick(rand, NOTE_TEMPLATES);

    return {
      id: `student-${index + 1}`,
      name,
      subjects,
      country,
      plan,
      completedLessons,
      lastLessonDate,
      progress,
      status,
      enrolledSince,
      notes: noteTemplate(subjects[0] as string),
    };
  });
}

export const TUTOR_STUDENTS: TutorStudent[] = buildStudents();

export function getStudents(): TutorStudent[] {
  return TUTOR_STUDENTS;
}

export function filterStudents(
  students: TutorStudent[],
  status: StudentStatus | 'all',
  query: string,
): TutorStudent[] {
  const trimmedQuery = query.trim().toLowerCase();
  return students.filter((student) => {
    const matchesStatus = status === 'all' || student.status === status;
    const matchesQuery =
      trimmedQuery.length === 0 ||
      student.name.toLowerCase().includes(trimmedQuery) ||
      student.subjects.some((subject) => subject.toLowerCase().includes(trimmedQuery));
    return matchesStatus && matchesQuery;
  });
}
