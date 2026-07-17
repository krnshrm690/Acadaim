import { z } from 'zod';

/**
 * The tracking plan — Engineering Standards §3 (`noun_verb`, snake_case).
 * Every event shipped through `track()` must validate against a schema here.
 * Extend this file, never call `track()` with an unlisted event name.
 */
export const TrackingPlan = {
  trial_booked: z.object({
    subjectId: z.string(),
    tutorId: z.string(),
    market: z.string(),
  }),
  lesson_joined: z.object({
    lessonId: z.string(),
    role: z.enum(['student', 'tutor']),
  }),
  payment_succeeded: z.object({
    accountId: z.string(),
    amountMinorUnits: z.number().int(),
    currency: z.string().length(3),
  }),
  ai_session_started: z.object({
    mode: z.enum(['tutor', 'homework', 'revision', 'quiz', 'concept_builder', 'flashcards']),
  }),
} as const;

export type TrackingPlan = typeof TrackingPlan;
export type EventName = keyof TrackingPlan;
export type EventPayload<N extends EventName> = z.infer<TrackingPlan[N]>;
