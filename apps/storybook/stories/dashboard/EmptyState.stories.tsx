import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsEmptyState, DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsEmptyState> = {
  title: 'Dashboard/EmptyState',
  component: DsEmptyState,
};
export default meta;
type Story = StoryObj<typeof DsEmptyState>;

export const Default: Story = {
  args: {
    icon: <DsIcon name="inbox" size={24} />,
    title: 'No lessons booked yet',
    description: 'Book your first free trial lesson to get started.',
    action: <DsButton variant="primary">Book Free Trial</DsButton>,
  },
};
