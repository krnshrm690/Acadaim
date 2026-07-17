/**
 * Sprint 1.3 — Tutor Discovery mock data. No backend, no Prisma: every field
 * here is generated once at module load from a small set of realistic name
 * pools plus a seeded (not Math.random/Date.now) pseudo-random generator, so
 * the ~40-tutor catalog is varied but fully reproducible between runs and
 * between server/client renders.
 */

export interface Tutor {
  id: string;
  name: string;
  country: string;
  subjects: string[];
  languages: string[];
  experienceYears: number;
  rating: number;
  reviews: number;
  rate: number;
  bio: string;
  tags: string[];
  responseTimeHours: number;
  online: boolean;
  offline: boolean;
  instantBooking: boolean;
  availability: AvailabilitySlot[];
  verified: boolean;
  createdAt: string;
}

export type AvailabilitySlot = 'weekday-mornings' | 'weekday-evenings' | 'weekends';

export const AVAILABILITY_OPTIONS: Array<{ value: AvailabilitySlot; label: string }> = [
  { value: 'weekday-mornings', label: 'Weekday mornings' },
  { value: 'weekday-evenings', label: 'Weekday evenings' },
  { value: 'weekends', label: 'Weekends' },
];

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English Literature',
  'Computer Science',
  'Spanish',
  'French',
  'German',
  'Mandarin Chinese',
  'History',
  'Economics',
  'Statistics',
  'Music Theory',
  'Public Speaking',
  'SAT / ACT Prep',
] as const;

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'New Zealand',
  'Singapore',
  'UAE',
  'India',
  'Nigeria',
  'Kenya',
  'Ghana',
  'South Africa',
  'Philippines',
  'Spain',
  'France',
  'Germany',
  'Italy',
  'Sweden',
  'Norway',
  'Poland',
  'Ukraine',
  'Czech Republic',
  'Netherlands',
  'Ireland',
  'Brazil',
  'Mexico',
  'Japan',
  'South Korea',
  'China',
  'Egypt',
  'Pakistan',
] as const;

export const LANGUAGES = [
  'English',
  'Spanish',
  'French',
  'German',
  'Mandarin',
  'Hindi',
  'Arabic',
  'Portuguese',
  'Polish',
  'Ukrainian',
  'Japanese',
  'Korean',
  'Swahili',
  'Tagalog',
  'Dutch',
  'Italian',
] as const;

const TAGS_POOL = [
  'Exam Prep',
  'IB Certified',
  'Native Speaker',
  'University Level',
  'Beginner Friendly',
  'Conversational Practice',
  'Homework Help',
  'STEM Specialist',
  'Patient & Encouraging',
  'Advanced Placement',
  'Certified Teacher',
  'Kids & Teens',
  'Adult Learners',
  'Business English',
  'Test Prep Specialist',
] as const;

const RESPONSE_TIME_BUCKETS = [1, 2, 4, 6, 12, 24] as const;

const BIO_TEMPLATES = [
  (subject: string, years: number) =>
    `Passionate about ${subject}, with ${years} years of experience helping students build real, lasting understanding — not just exam answers.`,
  (subject: string, years: number) =>
    `${years}-year veteran ${subject} tutor. I focus on clear explanations, worked examples, and steady, measurable progress.`,
  (subject: string, years: number) =>
    `I make ${subject} click. Over ${years} years I've taught learners of every level, from first steps to advanced exam prep.`,
  (subject: string, years: number) =>
    `Calm, structured ${subject} lessons built around your goals — ${years} years of experience, hundreds of students supported.`,
] as const;

/** Deterministic mulberry32-style generator — same seed always gives the same sequence. */
export function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rand: () => number, items: readonly T[]): T {
  return items[Math.floor(rand() * items.length)] as T;
}

export function pickMany<T>(rand: () => number, items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  for (let i = 0; i < count && pool.length > 0; i += 1) {
    const index = Math.floor(rand() * pool.length);
    result.push(pool.splice(index, 1)[0] as T);
  }
  return result;
}

const NAME_SEED: Array<{ name: string; country: string }> = [
  { name: 'Elena Petrova', country: 'United Kingdom' },
  { name: 'James Okafor', country: 'Nigeria' },
  { name: 'Mei Lin', country: 'Singapore' },
  { name: 'Carlos Mendoza', country: 'Mexico' },
  { name: 'Fatima Al-Sayed', country: 'UAE' },
  { name: "Liam O'Connor", country: 'Ireland' },
  { name: 'Priya Sharma', country: 'India' },
  { name: 'Hiroshi Tanaka', country: 'Japan' },
  { name: 'Sofia Rossi', country: 'Italy' },
  { name: 'Anna Kowalski', country: 'Poland' },
  { name: 'David Kim', country: 'South Korea' },
  { name: 'Grace Wanjiru', country: 'Kenya' },
  { name: 'Lucas Silva', country: 'Brazil' },
  { name: 'Emma Johansson', country: 'Sweden' },
  { name: 'Ahmed Hassan', country: 'Egypt' },
  { name: 'Isabella Garcia', country: 'Spain' },
  { name: 'Noah Williams', country: 'United States' },
  { name: 'Olivia Brown', country: 'Canada' },
  { name: 'Ethan Clarke', country: 'Australia' },
  { name: 'Chloe Martin', country: 'France' },
  { name: 'Lena Schmidt', country: 'Germany' },
  { name: 'Yuki Sato', country: 'Japan' },
  { name: 'Wei Zhang', country: 'China' },
  { name: 'Ravi Patel', country: 'India' },
  { name: 'Amara Okonkwo', country: 'Nigeria' },
  { name: 'Daniel Novak', country: 'Czech Republic' },
  { name: 'Ingrid Andersen', country: 'Norway' },
  { name: 'Miguel Fernandez', country: 'Spain' },
  { name: 'Aisha Ibrahim', country: 'UAE' },
  { name: 'Ben Taylor', country: 'United Kingdom' },
  { name: 'Charlotte White', country: 'New Zealand' },
  { name: 'Nadia Petrenko', country: 'Ukraine' },
  { name: 'Tomasz Nowak', country: 'Poland' },
  { name: 'Sarah Thompson', country: 'United States' },
  { name: 'Kwame Mensah', country: 'Ghana' },
  { name: 'Lin Chen', country: 'China' },
  { name: 'Maria Santos', country: 'Philippines' },
  { name: 'Jasper de Vries', country: 'Netherlands' },
  { name: 'Zara Ahmed', country: 'Pakistan' },
  { name: 'Oliver Bennett', country: 'United States' },
];

function buildTutors(): Tutor[] {
  return NAME_SEED.map(({ name, country }, index) => {
    const rand = seededRandom(index * 104729 + 17);

    const subjectCount = rand() > 0.6 ? 2 : 1;
    const subjects = pickMany(rand, SUBJECTS, subjectCount);
    const languageCount = 1 + Math.floor(rand() * 2);
    const languages = [
      'English',
      ...pickMany(
        rand,
        LANGUAGES.filter((l) => l !== 'English'),
        languageCount,
      ),
    ];

    const experienceYears = 1 + Math.floor(rand() * 14);
    const rating = Math.round((4.2 + rand() * 0.8) * 10) / 10;
    const reviews = 6 + Math.floor(rand() * 320);
    const rate = 14 + Math.floor(rand() * 70);
    const responseTimeHours = pick(rand, RESPONSE_TIME_BUCKETS);
    const offline = rand() > 0.55;
    // Guarantee at least one delivery mode — never both false.
    const online = rand() > 0.12 || !offline;
    const instantBooking = rand() > 0.62;
    const verified = rand() > 0.15;
    const availability = pickMany(
      rand,
      AVAILABILITY_OPTIONS.map((o) => o.value),
      1 + Math.floor(rand() * 2),
    );
    const tags = pickMany(rand, TAGS_POOL, 2 + Math.floor(rand() * 2));
    const bioTemplate = pick(rand, BIO_TEMPLATES);
    const createdDaysAgo = Math.floor(rand() * 720);
    const createdAt = new Date(Date.UTC(2026, 6, 17) - createdDaysAgo * 86_400_000).toISOString();

    return {
      id: `tutor-${index + 1}`,
      name,
      country,
      subjects,
      languages,
      experienceYears,
      rating,
      reviews,
      rate,
      bio: bioTemplate(subjects[0] as string, experienceYears),
      tags,
      responseTimeHours,
      online,
      offline,
      instantBooking,
      availability,
      verified,
      createdAt,
    };
  });
}

export const TUTORS: Tutor[] = buildTutors();

export type SortKey =
  'recommended' | 'rating-desc' | 'price-asc' | 'price-desc' | 'experience-desc' | 'newest';

export const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'rating-desc', label: 'Highest rated' },
  { value: 'price-asc', label: 'Lowest price' },
  { value: 'price-desc', label: 'Highest price' },
  { value: 'experience-desc', label: 'Most experienced' },
  { value: 'newest', label: 'Newest' },
];

export const EXPERIENCE_OPTIONS = [
  { value: '0', label: 'Any experience' },
  { value: '1', label: '1+ years' },
  { value: '3', label: '3+ years' },
  { value: '5', label: '5+ years' },
  { value: '10', label: '10+ years' },
];

export const RATING_OPTIONS = [
  { value: '0', label: 'Any rating' },
  { value: '4', label: '4.0+ stars' },
  { value: '4.5', label: '4.5+ stars' },
  { value: '4.8', label: '4.8+ stars' },
];

export const PAGE_SIZE = 9;
