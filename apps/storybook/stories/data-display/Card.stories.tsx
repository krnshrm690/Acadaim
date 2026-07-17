import type { Meta, StoryObj } from '@storybook/react';
import { DsCard } from '@acadaim/design-system';

const meta: Meta<typeof DsCard> = {
  title: 'Data Display/Card',
  component: DsCard,
};
export default meta;
type Story = StoryObj<typeof DsCard>;

export const Default: Story = {
  args: {
    children: 'Next lesson: Calculus with Elena Petrova, today at 4:00 PM.',
    padding: 24,
  },
};

export const Hoverable: Story = {
  args: { children: 'Hover to see the lift + shadow-md transition.', hoverable: true },
};
