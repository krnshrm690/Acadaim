/** Content transcribed from the frozen Acadaim Homepage design (js/homepage.jsx). */

export const MARKETING_PATHS = {
  home: '/',
  subjects: '/#subjects',
  tutors: '/#tutors',
  /** The real Tutor Discovery listing (Sprint 1.3) — distinct from `tutors`, the in-page anchor. */
  tutorsPage: '/tutors',
  stories: '/#stories',
  trial: '/trial',
  login: '/login',
  signup: '/signup',
  becomeTutor: '/signup?role=teacher',
  contact: 'mailto:hello@acadaim.com',
} as const;

export const SUBJECTS = [
  {
    icon: 'sigma',
    name: 'Mathematics',
    description: 'Arithmetic through calculus, across IB, A-Level, AP and national curricula.',
    tutorCount: 340,
  },
  {
    icon: 'atom',
    name: 'Physics',
    description: 'Mechanics, electromagnetism and modern physics, with exam-focused practice.',
    tutorCount: 180,
  },
  {
    icon: 'flask-conical',
    name: 'Chemistry',
    description: 'Organic, inorganic and physical chemistry, plus guided lab preparation.',
    tutorCount: 156,
  },
  {
    icon: 'code-2',
    name: 'Computer Science',
    description: 'Programming fundamentals to AP CS, algorithms and project mentoring.',
    tutorCount: 210,
  },
  {
    icon: 'book-open',
    name: 'English Literature',
    description: 'Close reading, essay structure and literary analysis for every level.',
    tutorCount: 265,
  },
  {
    icon: 'languages',
    name: 'Languages',
    description: 'English, Spanish, French and Mandarin with native-fluent tutors.',
    tutorCount: 410,
  },
] as const;

/** `id` matches the corresponding entry in tutors/data.ts's NAME_SEED-derived catalog (Sprint 1.3), so these cards can link straight to `/tutors/[id]` (Sprint 1.4). */
export const TUTORS = [
  {
    id: 'tutor-1',
    name: 'Elena Petrova',
    country: 'United Kingdom',
    subjects: ['Mathematics', 'Physics'],
    rating: 4.9,
    reviews: 212,
    experience: 8,
    languages: ['English', 'Russian'],
    rate: 32,
    verified: true,
  },
  {
    id: 'tutor-2',
    name: 'James Okafor',
    country: 'Nigeria',
    subjects: ['Chemistry'],
    rating: 4.8,
    reviews: 154,
    experience: 6,
    languages: ['English'],
    rate: 28,
    verified: true,
  },
  {
    id: 'tutor-3',
    name: 'Mei Lin',
    country: 'Singapore',
    subjects: ['Mandarin', 'English'],
    rating: 5.0,
    reviews: 98,
    experience: 5,
    languages: ['English', 'Mandarin'],
    rate: 26,
    verified: true,
  },
] as const;

export const STEPS = [
  {
    icon: 'search',
    title: 'Tell us your goal',
    body: 'Share the subject, curriculum and level. We match you to tutors who fit — not a random list.',
  },
  {
    icon: 'calendar-check',
    title: 'Book a free trial',
    body: 'Pick a tutor and a time that works for you. No payment required for your first lesson.',
  },
  {
    icon: 'video',
    title: 'Learn 1-on-1',
    body: 'Meet in a focused online classroom with a shared whiteboard, saved notes and recordings.',
  },
  {
    icon: 'trending-up',
    title: 'Track progress',
    body: 'See mastery grow topic by topic, with calm weekly reports for students and parents.',
  },
] as const;

export const FEATURES = [
  {
    icon: 'sparkles',
    title: 'AI study companion',
    body: 'An always-available tutor that explains, gives worked examples and sets practice — never just answers.',
  },
  {
    icon: 'clipboard-check',
    title: 'Homework assistant',
    body: 'Guided hints that build understanding step by step, so learning happens with the work.',
  },
  {
    icon: 'bar-chart-3',
    title: 'Progress insights',
    body: 'Weak topics surfaced constructively, with a clear plan for what to study next.',
  },
  {
    icon: 'shield-check',
    title: 'Verified tutors',
    body: 'Every tutor passes an identity check, credential review and live teaching assessment.',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    icon: 'graduation-cap',
    title: 'Expert Tutors',
    body: 'Every tutor passes an identity check, credential review and live teaching assessment before joining.',
  },
  {
    icon: 'calendar-clock',
    title: 'Flexible Scheduling',
    body: 'Book around school, work and time zones — reschedule free up to 24 hours ahead of any lesson.',
  },
  {
    icon: 'globe',
    title: 'Global Learning',
    body: 'Learn with verified tutors from around the world, in the curriculum and language you need.',
  },
  {
    icon: 'lock',
    title: 'Secure Payments',
    body: 'Pay per lesson or subscribe with encrypted, PCI-compliant checkout — cancel anytime, no hidden fees.',
  },
  {
    icon: 'user-check',
    title: 'Personalized Learning',
    body: 'Every plan adapts to your goals, pace and learning style — never a one-size-fits-all curriculum.',
  },
  {
    icon: 'trending-up',
    title: 'Progress Tracking',
    body: 'Weekly reports show mastery growing topic by topic, so progress is never left to guesswork.',
  },
] as const;

export const STATISTICS = [
  { icon: 'users', value: '42,000+', label: 'Students taught' },
  { icon: 'globe', value: '8+', label: 'Countries served' },
  { icon: 'star', value: '4.9/5', label: 'Average tutor rating' },
  { icon: 'clock', value: '310,000+', label: 'Hours delivered' },
] as const;

export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'New Zealand',
  'Singapore',
  'UAE',
  'India',
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "My daughter's confidence in maths changed completely within a month. The weekly reports mean I always know how she's doing.",
    name: 'Sarah M.',
    role: 'Parent · Toronto',
  },
  {
    quote:
      'I finally understood calculus. My tutor explained it in a way that just clicked, and the AI helped me practise between lessons.',
    name: 'Daniel K.',
    role: 'Student · Singapore',
  },
  {
    quote:
      'Transparent pricing and real credentials — exactly what I wanted for my son. It feels like a proper school, not a marketplace.',
    name: 'Amara O.',
    role: 'Parent · London',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'How does trial booking work?',
    answer:
      'Pick a subject and tutor, then choose a time that works for you. No payment is required for your first lesson.',
  },
  {
    question: 'Can I change tutors later?',
    answer:
      'Yes, anytime from your dashboard. There is no penalty for switching — we want the right fit for you.',
  },
  {
    question: 'How are tutors verified?',
    answer:
      'Every tutor completes an identity check, a credential review and a live teaching assessment before joining Acadaim.',
  },
  {
    question: 'What curricula do you support?',
    answer:
      'IB, A-Levels, AP and the national curricula of the US, UK, Canada, Australia, New Zealand, Singapore, the UAE and India.',
  },
  {
    question: 'Is the AI a replacement for tutors?',
    answer:
      'No. The AI supports practice and revision between lessons. Learning is always led by a real, verified teacher.',
  },
] as const;
