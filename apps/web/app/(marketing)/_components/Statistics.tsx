'use client';

import type { CSSProperties } from 'react';
import { DsIcon, DsStatCard } from '@acadaim/design-system';
import { Section } from './Section';
import { STATISTICS } from './data';

export function Statistics() {
  return (
    <Section pad={72} style={{ background: 'var(--bg-surface)' }}>
      <div
        className="grid-auto"
        style={
          { '--grid-cols': 4, '--grid-cols-tablet': 2, '--grid-cols-mobile': 2 } as CSSProperties
        }
      >
        {STATISTICS.map((stat) => (
          <DsStatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            icon={<DsIcon name={stat.icon} size={20} />}
          />
        ))}
      </div>
    </Section>
  );
}
