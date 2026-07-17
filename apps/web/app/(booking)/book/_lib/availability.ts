import type { DayOfWeek, TutorProfile } from '../../../tutors/[id]/profileData';

/**
 * Sprint 1.5 — mock booking calendar. Reuses the tutor's already-generated
 * `weeklyAvailability` (Sprint 1.4) as the source of which weekdays/slots are
 * open, projected onto the next `daysAhead` real calendar dates. No backend,
 * no live availability — this is illustrative scheduling only.
 */

export interface AvailableSlot {
  time: string;
  label: string;
}

export interface AvailableDay {
  /** ISO yyyy-mm-dd */
  date: string;
  weekday: DayOfWeek;
  slots: AvailableSlot[];
}

const SLOT_TIMES: Record<string, AvailableSlot> = {
  Morning: { time: '09:00', label: '9:00 AM' },
  Afternoon: { time: '14:00', label: '2:00 PM' },
  Evening: { time: '19:00', label: '7:00 PM' },
};

/** Date#getDay() is 0=Sunday..6=Saturday; profileData's DayOfWeek starts Monday. */
const JS_DAY_TO_DAY_OF_WEEK: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function getAvailableDays(profile: TutorProfile, daysAhead = 14): AvailableDay[] {
  const days: AvailableDay[] = [];
  const today = new Date();

  for (let offset = 1; offset <= daysAhead; offset += 1) {
    const date = new Date(today);
    date.setDate(date.getDate() + offset);
    const weekday = JS_DAY_TO_DAY_OF_WEEK[date.getDay()] as DayOfWeek;

    const availabilityDay = profile.weeklyAvailability.find((day) => day.day === weekday);
    if (!availabilityDay) continue;

    const slots = availabilityDay.slots
      .filter((slot) => slot.available)
      .map((slot) => SLOT_TIMES[slot.label])
      .filter((slot): slot is AvailableSlot => Boolean(slot));

    if (slots.length === 0) continue;

    const isoDate = date.toISOString().slice(0, 10);
    days.push({ date: isoDate, weekday, slots });
  }

  return days;
}

export const TIMEZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Moscow',
  'Africa/Lagos',
  'Africa/Johannesburg',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Asia/Singapore',
  'Asia/Shanghai',
  'Asia/Tokyo',
  'Australia/Sydney',
  'Pacific/Auckland',
] as const;
