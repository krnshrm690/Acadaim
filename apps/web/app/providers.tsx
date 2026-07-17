'use client';

import type { ReactNode } from 'react';
import { DesignSystemProvider, ThemeProvider } from '@acadaim/design-system';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <DesignSystemProvider>{children}</DesignSystemProvider>
    </ThemeProvider>
  );
}
