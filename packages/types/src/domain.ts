import { z } from 'zod';
import { RoleSchema } from './roles';

/**
 * Core domain contract schemas — Engineering Architecture §3 (Database schema).
 * These are the cross-package shapes; packages/db's Prisma models are the
 * persistence-layer source of truth and must stay structurally compatible.
 */

export const MoneySchema = z.object({
  amountMinorUnits: z.number().int(),
  currency: z.string().length(3),
});
export type Money = z.infer<typeof MoneySchema>;

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().min(1),
  role: RoleSchema,
  locale: z.string(),
  market: z.string(),
  avatarUrl: z.string().url().nullable(),
  status: z.enum(['active', 'suspended', 'deleted']),
  createdAt: z.coerce.date(),
});
export type User = z.infer<typeof UserSchema>;

export const SubjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  category: z.string(),
  description: z.string(),
  icon: z.string(),
});
export type Subject = z.infer<typeof SubjectSchema>;

export const TutorProfileSchema = z.object({
  userId: z.string(),
  headline: z.string(),
  bio: z.string(),
  rateMinorUnits: z.number().int().nonnegative(),
  currency: z.string().length(3),
  rating: z.number().min(0).max(5).nullable(),
  verifiedAt: z.coerce.date().nullable(),
});
export type TutorProfile = z.infer<typeof TutorProfileSchema>;

export const BookingStatusSchema = z.enum([
  'pending',
  'confirmed',
  'completed',
  'cancelled',
  'no_show',
]);
export type BookingStatus = z.infer<typeof BookingStatusSchema>;

export const BookingSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  tutorId: z.string(),
  subjectId: z.string(),
  curriculumId: z.string().nullable(),
  start: z.coerce.date(),
  status: BookingStatusSchema,
  isTrial: z.boolean(),
});
export type Booking = z.infer<typeof BookingSchema>;

export const BookTrialInputSchema = z.object({
  subjectId: z.string(),
  tutorId: z.string(),
  start: z.coerce.date(),
  timezone: z.string(),
  studentEmail: z.string().email(),
  studentName: z.string().min(1),
});
export type BookTrialInput = z.infer<typeof BookTrialInputSchema>;

export const ProgressSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  subjectId: z.string(),
  topic: z.string(),
  mastery: z.number().min(0).max(1),
  updatedAt: z.coerce.date(),
});
export type Progress = z.infer<typeof ProgressSchema>;
