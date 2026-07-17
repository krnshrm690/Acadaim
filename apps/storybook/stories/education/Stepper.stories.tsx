import type { Meta, StoryObj } from '@storybook/react';
import { DsStepper } from '@acadaim/design-system';

const meta: Meta<typeof DsStepper> = {
  title: 'Education/Stepper',
  component: DsStepper,
};
export default meta;
type Story = StoryObj<typeof DsStepper>;

export const Default: Story = {
  args: {
    steps: ['Subject', 'Tutor', 'Date', 'Time', 'Details', 'Payment', 'Confirmation'],
    current: 2,
  },
};
