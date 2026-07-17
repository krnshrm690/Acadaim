import type { Meta, StoryObj } from '@storybook/react';
import { DsTopBar } from '@acadaim/design-system';

const meta: Meta<typeof DsTopBar> = {
  title: 'Dashboard/TopBar',
  component: DsTopBar,
};
export default meta;
type Story = StoryObj<typeof DsTopBar>;

export const Default: Story = {
  args: { search: true, searchPlaceholder: 'Search  ⌘K' },
};
