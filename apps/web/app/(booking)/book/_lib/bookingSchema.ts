import { z } from 'zod';

/**
 * Sprint 1.5 — Booking form contract. Kept local to the (booking) route
 * group (not @acadaim/types) since it's a mock-only client form shape, not
 * the eventual persistence contract (packages/types' BookingSchema/
 * BookTrialInputSchema are the future server-side shape).
 */

export const LessonTypeSchema = z.enum(['trial', 'regular']);
export type LessonType = z.infer<typeof LessonTypeSchema>;

export const DURATION_OPTIONS = [30, 60, 90] as const;
export const DurationSchema = z.union([z.literal(30), z.literal(60), z.literal(90)]);
export type Duration = z.infer<typeof DurationSchema>;

export const WeeklyFrequencySchema = z.enum(['once', 'twice', 'three-times']);
export type WeeklyFrequency = z.infer<typeof WeeklyFrequencySchema>;

export const WEEKLY_FREQUENCY_OPTIONS: Array<{ value: WeeklyFrequency; label: string }> = [
  { value: 'once', label: 'Once a week' },
  { value: 'twice', label: 'Twice a week' },
  { value: 'three-times', label: 'Three times a week' },
];

export const BookingFormSchema = z.object({
  tutorId: z.string().min(1),
  subject: z.string().min(1, 'Choose a subject.'),
  lessonType: LessonTypeSchema,
  durationMinutes: DurationSchema,
  timezone: z.string().min(1, 'Choose your timezone.'),
  preferredLanguage: z.string().trim().min(1, 'Enter your preferred language.'),
  learningGoals: z
    .string()
    .trim()
    .min(1, 'Tell the tutor what you want to achieve.')
    .max(300, 'Keep learning goals under 300 characters.'),
  notes: z.string().trim().max(500, 'Keep notes under 500 characters.'),
  weeklyFrequency: WeeklyFrequencySchema,
  preferredStartDate: z.string().min(1, 'Choose a preferred start date.'),
  selectedDate: z.string().min(1, 'Select an available date.'),
  selectedTime: z.string().min(1, 'Select an available time.'),
});
export type BookingFormValues = z.infer<typeof BookingFormSchema>;

export const BOOKING_FORM_DEFAULTS: Omit<
  BookingFormValues,
  'tutorId' | 'subject' | 'timezone' | 'selectedDate' | 'selectedTime'
> = {
  lessonType: 'trial',
  durationMinutes: 30,
  preferredLanguage: '',
  learningGoals: '',
  notes: '',
  weeklyFrequency: 'once',
  preferredStartDate: '',
};

export interface ConfirmedBooking extends BookingFormValues {
  bookingId: string;
  createdAt: string;
}
