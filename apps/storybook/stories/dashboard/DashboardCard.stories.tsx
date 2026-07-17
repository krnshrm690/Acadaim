import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsDashboardCard } from '@acadaim/design-system';

const meta: Meta<typeof DsDashboardCard> = {
  title: 'Dashboard/DashboardCard',
  component: DsDashboardCard,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'auto'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsDashboardCard>;

export const Default: Story = {
  args: {
    title: "Today's lesson",
    description: 'Calculus with Elena Petrova',
    action: <DsButton variant="outline" size="sm">Join</DsButton>,
    size: 'md',
    children: 'Starts at 4:00 PM — shared whiteboard and recording included.',
  },
};
