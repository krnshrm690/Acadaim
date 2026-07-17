import type { Meta, StoryObj } from '@storybook/react';
import { DsCommandPalette, DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsCommandPalette> = {
  title: 'Navigation/CommandPalette',
  component: DsCommandPalette,
};
export default meta;
type Story = StoryObj<typeof DsCommandPalette>;

export const Default: Story = {
  args: {
    open: true,
    groups: [
      {
        label: 'Pages',
        items: [
          { label: 'Book a lesson', icon: <DsIcon name="calendar-check" size={16} /> },
          { label: 'Ask AI', icon: <DsIcon name="sparkles" size={16} /> },
        ],
      },
      {
        label: 'Actions',
        items: [{ label: 'Start quiz', hint: 'Mathematics', icon: <DsIcon name="pencil" size={16} /> }],
      },
    ],
  },
};
