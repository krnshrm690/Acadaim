import { BookingFormSchema, type BookingFormValues, type ConfirmedBooking } from './bookingSchema';

const DRAFT_KEY = 'acadaim:booking-draft';
const CONFIRMED_KEY = 'acadaim:booking-confirmed';

/**
 * Sprint 1.5 — booking state survives refresh via localStorage (no backend).
 * Draft is partial while the form is being filled in; only a schema-valid
 * draft can move on to the review step.
 */
export function readDraft(): Partial<BookingFormValues> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<BookingFormValues>) : null;
  } catch {
    return null;
  }
}

export function writeDraft(draft: Partial<BookingFormValues>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Storage can be unavailable (private browsing, quota) — the form still
    // works in-session even if it can't persist across a refresh.
  }
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // No-op — nothing to clean up if storage isn't available.
  }
}

export function readValidDraft(): BookingFormValues | null {
  const draft = readDraft();
  if (!draft) return null;
  const parsed = BookingFormSchema.safeParse(draft);
  return parsed.success ? parsed.data : null;
}

export function readConfirmedBooking(): ConfirmedBooking | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONFIRMED_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ConfirmedBooking) : null;
  } catch {
    return null;
  }
}

export function writeConfirmedBooking(booking: ConfirmedBooking): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIRMED_KEY, JSON.stringify(booking));
  } catch {
    // Confirmation still renders in-session even if it can't persist.
  }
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
