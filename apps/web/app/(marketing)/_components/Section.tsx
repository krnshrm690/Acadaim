import type { CSSProperties, ReactNode } from 'react';

export function Section({
  children,
  bg,
  id,
  pad = 96,
  style,
}: {
  children: ReactNode;
  bg?: string;
  id?: string;
  pad?: number;
  style?: CSSProperties;
}) {
  return (
    <section id={id} style={{ background: bg ?? 'transparent', padding: `${pad}px 0`, ...style }}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  overline,
  title,
  sub,
  center,
}: {
  overline?: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div
      style={{
        marginBottom: 48,
        maxWidth: 640,
        marginLeft: center ? 'auto' : 0,
        marginRight: center ? 'auto' : 0,
        textAlign: center ? 'center' : 'left',
      }}
    >
      {overline && (
        <div
          style={{
            font: 'var(--text-overline)',
            color: 'var(--brand-secondary)',
            letterSpacing: 'var(--letter-spacing-wide)',
            marginBottom: 12,
          }}
        >
          {overline}
        </div>
      )}
      <h2
        style={{
          font: 'var(--text-display-4)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--letter-spacing-tight)',
          margin: '0 0 16px',
        }}
      >
        {title}
      </h2>
      {sub && <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', margin: 0 }}>{sub}</p>}
    </div>
  );
}
