import type { Preview } from '@storybook/react';
import React, { useEffect, useSyncExternalStore } from 'react';
import {
  isDesignSystemReady,
  loadDesignSystemBundle,
  subscribeDesignSystemReady,
  ThemeProvider,
} from '@acadaim/design-system';
import '@acadaim/design-system/styles.css';

/**
 * The design system ships as a vendored bundle loaded client-side (see
 * packages/design-system/README.md). Every story waits for it here instead
 * of repeating this in each story file.
 */
function DesignSystemReadyGate({ children }: { children: React.ReactNode }) {
  const ready = useSyncExternalStore(subscribeDesignSystemReady, isDesignSystemReady, () => false);

  useEffect(() => {
    void loadDesignSystemBundle();
  }, []);

  if (!ready) {
    return (
      <div style={{ padding: 24, font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
        Loading design system…
      </div>
    );
  }

  return <>{children}</>;
}

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: {
      default: 'page',
      values: [
        { name: 'page', value: '#FFFFFF' },
        { name: 'surface', value: '#F8FAFC' },
        { name: 'inverse', value: '#0F172A' },
      ],
    },
    a11y: {
      test: 'error',
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider>
        <DesignSystemReadyGate>
          <div style={{ padding: 24 }}>
            <Story />
          </div>
        </DesignSystemReadyGate>
      </ThemeProvider>
    ),
  ],
};

export default preview;
