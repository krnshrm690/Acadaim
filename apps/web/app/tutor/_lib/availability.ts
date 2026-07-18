import { readJSON, writeJSON } from '@/lib/localStorageJSON';

/**
 * Sprint 1.7 — mock weekly availability editor. Mock only, persisted
 * locally: no real calendar integration.
 */

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type TimeBlock = 'morning' | 'afternoon' | 'evening';
export type WeeklyAvailability = Record<DayKey, Record<TimeBlock, boolean>>;

export const DAYS: Array<{ key: DayKey; label: string }> = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
];

export const TIME_BLOCKS: Array<{ key: TimeBlock; label: string }> = [
  { key: 'morning', label: 'Morning' },
  { key: 'afternoon', label: 'Afternoon' },
  { key: 'evening', label: 'Evening' },
];

const STORAGE_KEY = 'acadaim:tutor-availability';

export function buildDefaultAvailability(): WeeklyAvailability {
  return DAYS.reduce((availability, day) => {
    availability[day.key] = { morning: false, afternoon: false, evening: false };
    return availability;
  }, {} as WeeklyAvailability);
}

export function readAvailability(): WeeklyAvailability {
  const parsed = readJSON<unknown>(STORAGE_KEY);
  return parsed && typeof parsed === 'object'
    ? (parsed as WeeklyAvailability)
    : buildDefaultAvailability();
}

export function writeAvailability(availability: WeeklyAvailability): void {
  writeJSON(STORAGE_KEY, availability);
}

export function toggleSlot(
  availability: WeeklyAvailability,
  day: DayKey,
  block: TimeBlock,
): WeeklyAvailability {
  return {
    ...availability,
    [day]: { ...availability[day], [block]: !availability[day][block] },
  };
}
