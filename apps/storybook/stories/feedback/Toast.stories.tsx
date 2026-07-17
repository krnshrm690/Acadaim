import type { Meta, StoryObj } from '@storybook/react';
import { DsToast } from '@acadaim/design-system';

const meta: Meta<typeof DsToast> = {
  title: 'Feedback/Toast',
  component: DsToast,
  argTypes: {
    tone: { control: 'select', options: ['info', 'success', 'warning', 'danger'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsToast>;

export const Success: Story = {
  args: { title: 'Trial booked', description: "You'll get a confirmation email shortly.", tone: 'success' },
};

export const Danger: Story = {
  args: { title: 'Booking failed', description: 'That time slot was just taken — pick another.', tone: 'danger' },
};
