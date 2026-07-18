import { describe, expect, it } from 'vitest';
import { getNotifications } from './notifications';

describe('getNotifications', () => {
  it('returns a non-empty list with valid types and icons', () => {
    const notifications = getNotifications();
    expect(notifications.length).toBeGreaterThan(0);
    for (const notification of notifications) {
      expect(['new_booking', 'cancellation', 'review_received', 'lesson_reminder']).toContain(
        notification.type,
      );
      expect(notification.icon.length).toBeGreaterThan(0);
      expect(notification.title.length).toBeGreaterThan(0);
    }
  });

  it('is deterministic across calls (ignoring type/id/title order)', () => {
    const strip = (entries: ReturnType<typeof getNotifications>) =>
      entries.map(({ id, type, title }) => ({ id, type, title }));
    expect(strip(getNotifications())).toEqual(strip(getNotifications()));
  });
});
