import type { Meta, StoryObj } from '@storybook/react';
import { DsTabs } from '@acadaim/design-system';

const meta: Meta<typeof DsTabs> = {
  title: 'Data Display/Tabs',
  component: DsTabs,
};
export default meta;
type Story = StoryObj<typeof DsTabs>;

export const Default: Story = {
  args: {
    tabs: [
      { value: 'upcoming', label: 'Upcoming' },
      { value: 'completed', label: 'Completed' },
      { value: 'cancelled', label: 'Cancelled' },
    ],
    defaultValue: 'upcoming',
  },
};
