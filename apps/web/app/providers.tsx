'use client';

import type { ReactNode } from 'react';
import { SessionProvider } from 'next-auth/react';
import { DesignSystemProvider, ThemeProvider } from '@acadaim/design-system';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <DesignSystemProvider>{children}</DesignSystemProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
