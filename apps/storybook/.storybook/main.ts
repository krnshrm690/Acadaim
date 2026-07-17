import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  core: {
    disableTelemetry: true,
  },
  typescript: {
    reactDocgen: false,
  },
  // Static builds hit a known Storybook 8 + Vite issue ("Unable to preload
  // CSS") where the code-split stylesheet is fetched via a dynamic
  // <link rel="stylesheet"> injected at runtime instead of a plain static
  // <link> in the HTML head, and that dynamic load intermittently fails.
  // Bundling CSS into a single file removes that code path entirely.
  async viteFinal(viteConfig) {
    viteConfig.build = { ...viteConfig.build, cssCodeSplit: false };
    return viteConfig;
  },
};

export default config;
