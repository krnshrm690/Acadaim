/**
 * Sprint 1.4 — Tutor Profile mock data. Extends Sprint 1.3's Tutor catalog
 * with richer per-tutor content (bio detail, timeline, reviews, weekly
 * availability, stats) using the same seeded-generator approach: no
 * Math.random/Date.now, so every field is reproducible across renders and
 * between server and client.
 */

import { COUNTRIES, TUTORS, pick, pickMany, seededRandom, type Tutor } from '../data';

export interface SubjectDetail {
  subject: string;
  level: string;
  curriculum: string;
  examBoards: string[];
}

export type TimelineEntryType = 'education' | 'position' | 'certification' | 'award';

export interface TimelineEntry {
  type: TimelineEntryType;
  title: string;
  organization: string;
  period: string;
  description?: string;
}

export interface ProfileStatistics {
  lessonsTaught: number;
  studentsCount: number;
  avgResponseTimeHours: number;
  completionRate: number;
  repeatStudentsRate: number;
  rating: number;
}

export interface Review {
  id: string;
  studentName: string;
  country: string;
  rating: number;
  date: string;
  comment: string;
}

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface AvailabilityDay {
  day: DayOfWeek;
  slots: Array<{ label: string; available: boolean }>;
}

export interface TutorProfile extends Tutor {
  teachingPhilosophy: string;
  teachingStyle: string;
  studentExpectations: string;
  subjectDetails: SubjectDetail[];
  timeline: TimelineEntry[];
  statistics: ProfileStatistics;
  /** Named distinctly from the inherited `reviews` count (Tutor.reviews). */
  studentReviews: Review[];
  weeklyAvailability: AvailabilityDay[];
}

const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'University Level'] as const;

const CURRICULA = ['IB', 'A-Level', 'AP', 'GCSE', 'Common Core', 'National Curriculum'] as const;

const EXAM_BOARDS = [
  'Cambridge International',
  'Edexcel',
  'AQA',
  'OCR',
  'College Board',
  'IB Organization',
] as const;

const UNIVERSITIES = [
  'University of Oxford',
  'University of Cambridge',
  'Stanford University',
  'MIT',
  'University of Toronto',
  'National University of Singapore',
  'University of Cape Town',
  'University of São Paulo',
  'Delhi University',
  'Seoul National University',
  'University of Melbourne',
  'Trinity College Dublin',
] as const;

const DEGREES = [
  "Bachelor's in Education",
  "Master's in Applied Mathematics",
  "Bachelor's in Physics",
  "Master's in Linguistics",
  'PhD in Chemistry',
  "Bachelor's in Computer Science",
  "Master's in Curriculum Design",
] as const;

const CERTIFICATIONS = [
  'Certified TEFL/TESOL Instructor',
  'IB Certified Educator',
  'Cambridge CELTA',
  'National Board Certified Teacher',
  'Advanced Placement Reader',
] as const;

const AWARDS = [
  'Tutor of the Year, Acadaim Community Awards',
  'Excellence in Online Teaching Award',
  '5-Star Educator Recognition',
  'Top-Rated Tutor, Three Years Running',
] as const;

const TEACHING_PHILOSOPHY_TEMPLATES = [
  (subject: string) =>
    `I believe every student can excel at ${subject} once concepts are explained clearly and practice stays consistent. My goal is to build real confidence alongside real competence — never just memorized steps.`,
  (subject: string) =>
    `${subject} clicks when it's taught in the right order, at the right pace. I meet students where they are, then build a path forward that actually makes sense to them.`,
  (subject: string) =>
    `Learning ${subject} shouldn't feel like a race. I focus on deep understanding first — speed and exam technique follow naturally once the fundamentals are solid.`,
  (subject: string) =>
    `My approach to ${subject} is simple: explain the "why," not just the "how." Students who understand the reasoning retain it far longer than those who just memorize.`,
] as const;

const TEACHING_STYLE_TEMPLATES = [
  'Lessons are structured but flexible: a quick review, new material with worked examples, then practice tailored to your pace.',
  'I mix short explanations with lots of guided practice — you spend most of the lesson doing, not just listening.',
  'Every lesson starts with your questions from the week, then we build new material on top of what you already know.',
  'I use visual aids, real-world examples, and frequent check-ins to make sure nothing moves forward until it actually makes sense.',
] as const;

const STUDENT_EXPECTATIONS_TEMPLATES = [
  'Come with specific questions or recent homework, stay engaged during the lesson, and spend 20–30 minutes on practice between sessions.',
  "A notebook, a quiet space, and a willingness to ask 'why' — that's all I need from you. I'll bring the structure.",
  'Consistency matters more than intensity: regular short practice between lessons beats a single long cram session.',
  "Be honest when something isn't clicking — that's the fastest way for me to adjust and help you actually learn it.",
] as const;

const REVIEW_TEMPLATES = [
  (name: string, subject: string) =>
    `${name} explains ${subject} so clearly — I finally understand topics I'd struggled with for months.`,
  (name: string, subject: string) =>
    `Patient, organized, and genuinely invested in my progress. My ${subject} grades have improved every term.`,
  (name: string, subject: string) =>
    `Lessons with ${name} are the highlight of my week. ${subject} used to stress me out; now it doesn't.`,
  (name: string, subject: string) =>
    `Highly recommend for ${subject}. ${name} adapts every lesson to what I actually need instead of a fixed script.`,
  (name: string, subject: string) =>
    `${name} is encouraging without being soft on the details — exactly the balance I needed for ${subject}.`,
  (name: string, subject: string) =>
    `Booked a trial lesson on a whim and stayed for a full term. ${name}'s ${subject} lessons are worth every penny.`,
] as const;

const REVIEWER_FIRST_NAMES = [
  'Sarah',
  'Daniel',
  'Amara',
  'Noah',
  'Yui',
  'Diego',
  'Fatima',
  'Liam',
  'Priya',
  'Mateus',
  'Aisha',
  'Connor',
  'Mei',
  'Tunde',
  'Ingrid',
] as const;

const REVIEWER_LAST_INITIALS = [
  'A.',
  'B.',
  'K.',
  'L.',
  'M.',
  'O.',
  'R.',
  'S.',
  'T.',
  'W.',
] as const;

const AVAILABILITY_SLOT_LABELS = ['Morning', 'Afternoon', 'Evening'] as const;
const WEEKDAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function buildTimeline(tutor: Tutor, rand: () => number): TimelineEntry[] {
  const now = 2026;
  const startYear = now - tutor.experienceYears - (2 + Math.floor(rand() * 3));
  const entries: TimelineEntry[] = [];

  entries.push({
    type: 'education',
    title: pick(rand, DEGREES),
    organization: pick(rand, UNIVERSITIES),
    period: `${startYear} – ${startYear + 4}`,
    description: `Focused coursework in ${tutor.subjects[0]}, graduating with honors.`,
  });

  const teachingStart = startYear + 4;
  entries.push({
    type: 'position',
    title: `${tutor.subjects[0]} Tutor`,
    organization: 'Independent / Private Tutoring',
    period: `${teachingStart} – Present`,
    description: `Teaching ${tutor.subjects.join(' and ')} to students preparing for exams and building long-term mastery.`,
  });

  if (rand() > 0.5) {
    entries.push({
      type: 'position',
      title: `${tutor.subjects[0]} Teacher`,
      organization: `${pick(rand, UNIVERSITIES).replace('University of ', '')} Secondary School`,
      period: `${teachingStart} – ${teachingStart + 2 + Math.floor(rand() * 3)}`,
      description: 'Classroom teaching experience before moving to full-time private tutoring.',
    });
  }

  entries.push({
    type: 'certification',
    title: pick(rand, CERTIFICATIONS),
    organization: 'Professional Certification Board',
    period: `${now - Math.floor(rand() * 5) - 1}`,
  });

  if (rand() > 0.5) {
    entries.push({
      type: 'award',
      title: pick(rand, AWARDS),
      organization: 'Acadaim',
      period: `${now - Math.floor(rand() * 3)}`,
    });
  }

  return entries;
}

function buildReviews(tutor: Tutor, rand: () => number): Review[] {
  const count = 4 + Math.floor(rand() * 3);
  const ratingPool = [5, 5, 5, 4, 4, 3] as const;
  const tutorFirstName = tutor.name.split(' ')[0] as string;

  return Array.from({ length: count }, (_, i) => {
    const reviewerFirstName = pick(rand, REVIEWER_FIRST_NAMES);
    const lastInitial = pick(rand, REVIEWER_LAST_INITIALS);
    const subject = pick(rand, tutor.subjects);
    const daysAgo = 5 + Math.floor(rand() * 300);
    const date = new Date(Date.UTC(2026, 6, 17) - daysAgo * 86_400_000).toISOString();

    return {
      id: `${tutor.id}-review-${i + 1}`,
      studentName: `${reviewerFirstName} ${lastInitial}`,
      country: pick(rand, COUNTRIES),
      rating: pick(rand, ratingPool),
      date,
      comment: pick(rand, REVIEW_TEMPLATES)(tutorFirstName, subject),
    };
  });
}

function buildWeeklyAvailability(rand: () => number): AvailabilityDay[] {
  return WEEKDAYS.map((day) => ({
    day,
    slots: AVAILABILITY_SLOT_LABELS.map((label) => ({ label, available: rand() > 0.45 })),
  }));
}

function buildProfile(tutor: Tutor): TutorProfile {
  const rand = seededRandom(tutor.id.length * 999_331 + tutor.name.length * 7919);

  const subjectDetails: SubjectDetail[] = tutor.subjects.map((subject) => ({
    subject,
    level: pick(rand, LEVELS),
    curriculum: pick(rand, CURRICULA),
    examBoards: pickMany(rand, EXAM_BOARDS, 1 + Math.floor(rand() * 2)),
  }));

  const reviews = buildReviews(tutor, rand);
  const lessonsTaught = 60 + Math.floor(rand() * 900);
  const studentsCount = Math.max(8, Math.round(lessonsTaught / (3 + rand() * 6)));

  return {
    ...tutor,
    teachingPhilosophy: pick(rand, TEACHING_PHILOSOPHY_TEMPLATES)(tutor.subjects[0] as string),
    teachingStyle: pick(rand, TEACHING_STYLE_TEMPLATES),
    studentExpectations: pick(rand, STUDENT_EXPECTATIONS_TEMPLATES),
    subjectDetails,
    timeline: buildTimeline(tutor, rand),
    statistics: {
      lessonsTaught,
      studentsCount,
      avgResponseTimeHours: tutor.responseTimeHours,
      completionRate: Math.round((85 + rand() * 14) * 10) / 10,
      repeatStudentsRate: Math.round((40 + rand() * 55) * 10) / 10,
      rating: tutor.rating,
    },
    studentReviews: reviews,
    weeklyAvailability: buildWeeklyAvailability(rand),
  };
}

const PROFILES_BY_ID: Map<string, TutorProfile> = new Map(
  TUTORS.map((tutor) => [tutor.id, buildProfile(tutor)]),
);

export function getTutorProfile(id: string): TutorProfile | undefined {
  return PROFILES_BY_ID.get(id);
}

export function getAllTutorIds(): string[] {
  return TUTORS.map((tutor) => tutor.id);
}

/** Same-subject tutors first, then backfilled with any others so this always returns `count` (data allowing). */
export function getSimilarTutors(tutor: Tutor, count = 4): Tutor[] {
  const sameSubject = TUTORS.filter(
    (candidate) =>
      candidate.id !== tutor.id && candidate.subjects.some((s) => tutor.subjects.includes(s)),
  );
  const rest = TUTORS.filter(
    (candidate) => candidate.id !== tutor.id && !sameSubject.includes(candidate),
  );
  return [...sameSubject, ...rest].slice(0, count);
}
