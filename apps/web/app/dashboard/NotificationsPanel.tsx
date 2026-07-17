'use client';

import { useEffect, useMemo, useState } from 'react';
import { DsIcon, DsIconButton } from '@acadaim/design-system';
import { getNotifications, type NotificationType } from './_lib/notifications';

const ICONS: Record<NotificationType, string> = {
  lesson_reminder: 'clock',
  booking_confirmed: 'calendar-check',
  tutor_reply: 'message-circle',
  system: 'megaphone',
};

function formatRelativeTime(iso: string): string {
  const hours = Math.round((Date.now() - new Date(iso).getTime()) / (60 * 60 * 1000));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export function NotificationsPanel() {
  const [open, setOpen] = useState(false);
  const notifications = useMemo(() => getNotifications(), []);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <DsIconButton
          icon={<DsIcon name="bell" size={20} />}
          label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
          variant="ghost"
          onClick={() => setOpen((o) => !o)}
        />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 4,
              right: 4,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--color-danger)',
            }}
          />
        )}
      </div>

      {open && (
        <div
          role="region"
          aria-label="Notifications"
          className="dashboard-popover"
          style={{ right: 0 }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-4)',
              borderBottom: '1px solid var(--border-default)',
            }}
          >
            <h2 style={{ font: 'var(--text-h3)', color: 'var(--text-primary)', margin: 0 }}>
              Notifications
            </h2>
            <DsIconButton
              icon={<DsIcon name="x" size={16} />}
              label="Close notifications"
              variant="ghost"
              onClick={() => setOpen(false)}
            />
          </div>

          {notifications.length === 0 ? (
            <p
              style={{
                font: 'var(--text-body-sm)',
                color: 'var(--text-secondary)',
                padding: 'var(--space-6)',
                textAlign: 'center',
                margin: 0,
              }}
            >
              You&apos;re all caught up — no notifications yet.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 'var(--space-2)' }}>
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  style={{
                    display: 'flex',
                    gap: 12,
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-input)',
                    background: notification.read ? 'transparent' : 'var(--bg-accent-subtle)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'inline-flex',
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'var(--bg-surface)',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <DsIcon
                      name={ICONS[notification.type]}
                      size={16}
                      color="var(--brand-secondary)"
                    />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{ font: 'var(--text-body-sm-medium)', color: 'var(--text-primary)' }}
                    >
                      {notification.title}
                    </div>
                    <p
                      style={{
                        font: 'var(--text-body-sm)',
                        color: 'var(--text-secondary)',
                        margin: '2px 0 4px',
                      }}
                    >
                      {notification.description}
                    </p>
                    <span style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                      {formatRelativeTime(notification.timestamp)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
