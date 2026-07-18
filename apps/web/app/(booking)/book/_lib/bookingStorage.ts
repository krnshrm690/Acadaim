import { readJSON, removeJSON, writeJSON } from '@/lib/localStorageJSON';
import { BookingFormSchema, type BookingFormValues, type ConfirmedBooking } from './bookingSchema';

const DRAFT_KEY = 'acadaim:booking-draft';
const CONFIRMED_KEY = 'acadaim:booking-confirmed';

/**
 * Sprint 1.5 — booking state survives refresh via localStorage (no backend).
 * Draft is partial while the form is being filled in; only a schema-valid
 * draft can move on to the review step.
 */
export function readDraft(): Partial<BookingFormValues> | null {
  const parsed = readJSON<unknown>(DRAFT_KEY);
  return parsed && typeof parsed === 'object' ? (parsed as Partial<BookingFormValues>) : null;
}

export function writeDraft(draft: Partial<BookingFormValues>): void {
  writeJSON(DRAFT_KEY, draft);
}

export function clearDraft(): void {
  removeJSON(DRAFT_KEY);
}

export function readValidDraft(): BookingFormValues | null {
  const draft = readDraft();
  if (!draft) return null;
  const parsed = BookingFormSchema.safeParse(draft);
  return parsed.success ? parsed.data : null;
}

export function readConfirmedBooking(): ConfirmedBooking | null {
  const parsed = readJSON<unknown>(CONFIRMED_KEY);
  return parsed && typeof parsed === 'object' ? (parsed as ConfirmedBooking) : null;
}

export function writeConfirmedBooking(booking: ConfirmedBooking): void {
  writeJSON(CONFIRMED_KEY, booking);
}

function randomId(length: number): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < length; i += 1) {
    id += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return id;
}

/** A one-off confirmation reference, not seeded catalog content — no need to be reproducible. */
export function generateBookingId(): string {
  return `BK-${randomId(8)}`;
}
