import type { Meta, StoryObj } from '@storybook/react';
import { DsFooter } from '@acadaim/design-system';

const meta: Meta<typeof DsFooter> = {
  title: 'Navigation/Footer',
  component: DsFooter,
};
export default meta;
type Story = StoryObj<typeof DsFooter>;

export const Default: Story = {
  args: { logo: 'Acadaim', tagline: 'Aim Higher. Learn Smarter.' },
};
