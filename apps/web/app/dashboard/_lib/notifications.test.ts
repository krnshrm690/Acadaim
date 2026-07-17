import { describe, expect, it } from 'vitest';
import { getNotifications } from './notifications';

describe('getNotifications', () => {
  it('returns the four documented notification types', () => {
    const types = getNotifications().map((n) => n.type);
    expect(types).toEqual(
      expect.arrayContaining(['lesson_reminder', 'booking_confirmed', 'tutor_reply', 'system']),
    );
  });

  it('every notification has a non-empty title and description', () => {
    for (const notification of getNotifications()) {
      expect(notification.title.length).toBeGreaterThan(0);
      expect(notification.description.length).toBeGreaterThan(0);
    }
  });

  it('is deterministic across calls', () => {
    expect(getNotifications()).toEqual(getNotifications());
  });
});
