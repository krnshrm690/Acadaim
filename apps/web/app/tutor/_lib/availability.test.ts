import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildDefaultAvailability,
  DAYS,
  readAvailability,
  TIME_BLOCKS,
  toggleSlot,
  writeAvailability,
} from './availability';

beforeEach(() => {
  window.localStorage.clear();
});

describe('buildDefaultAvailability', () => {
  it('has every day and time block set to false', () => {
    const availability = buildDefaultAvailability();
    for (const day of DAYS) {
      for (const block of TIME_BLOCKS) {
        expect(availability[day.key][block.key]).toBe(false);
      }
    }
  });
});

describe('availability storage', () => {
  it('falls back to the default when nothing has been saved', () => {
    expect(readAvailability()).toEqual(buildDefaultAvailability());
  });

  it('round-trips a saved availability grid', () => {
    const availability = toggleSlot(buildDefaultAvailability(), 'mon', 'morning');
    writeAvailability(availability);
    expect(readAvailability()).toEqual(availability);
  });
});

describe('toggleSlot', () => {
  it('flips only the targeted day/block', () => {
    const original = buildDefaultAvailability();
    const toggled = toggleSlot(original, 'wed', 'evening');
    expect(toggled.wed.evening).toBe(true);
    expect(toggled.mon.morning).toBe(false);
    expect(original.wed.evening).toBe(false);
  });
});
