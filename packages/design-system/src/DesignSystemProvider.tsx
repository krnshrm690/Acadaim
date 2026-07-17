'use client';

import { useEffect, type ReactNode } from 'react';
import { loadDesignSystemBundle } from './runtime';

/**
 * Mount once near the root layout. Kicks off the design-system bundle load;
 * individual `Ds*` components subscribe to readiness themselves via
 * `createDsComponent`, so nothing else needs to await this.
 */
export function DesignSystemProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    void loadDesignSystemBundle();
  }, []);

  return <>{children}</>;
}
