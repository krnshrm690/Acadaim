import { describe, expect, it } from 'vitest';
import { addMinutes, formatInTimezone, isSameUtcDay } from './date';

describe('formatInTimezone', () => {
  it('formats a UTC instant in the requested timezone', () => {
    const date = new Date('2026-07-16T14:00:00Z');
    const formatted = formatInTimezone(date, 'America/New_York', 'en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    expect(formatted).toBe('10:00 AM');
  });

  it('produces a different wall-clock time for a different timezone', () => {
    const date = new Date('2026-07-16T14:00:00Z');
    const options: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit', hour12: true };
    const newYork = formatInTimezone(date, 'America/New_York', 'en-US', options);
    const singapore = formatInTimezone(date, 'Asia/Singapore', 'en-US', options);
    expect(newYork).not.toBe(singapore);
  });
});

describe('isSameUtcDay', () => {
  it('is true for two instants on the same UTC calendar day', () => {
    expect(isSameUtcDay(new Date('2026-07-16T00:00:00Z'), new Date('2026-07-16T23:59:59Z'))).toBe(true);
  });

  it('is false across a UTC day boundary', () => {
    expect(isSameUtcDay(new Date('2026-07-16T23:59:59Z'), new Date('2026-07-17T00:00:00Z'))).toBe(false);
  });
});

describe('addMinutes', () => {
  it('adds minutes without mutating the input date', () => {
    const start = new Date('2026-07-16T10:00:00Z');
    const result = addMinutes(start, 90);
    expect(result.toISOString()).toBe('2026-07-16T11:30:00.000Z');
    expect(start.toISOString()).toBe('2026-07-16T10:00:00.000Z');
  });

  it('supports negative minutes', () => {
    const start = new Date('2026-07-16T10:00:00Z');
    expect(addMinutes(start, -30).toISOString()).toBe('2026-07-16T09:30:00.000Z');
  });
});
