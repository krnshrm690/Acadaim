import type { Meta, StoryObj } from '@storybook/react';
import { DsBottomSheet } from '@acadaim/design-system';

const meta: Meta<typeof DsBottomSheet> = {
  title: 'Feedback/BottomSheet',
  component: DsBottomSheet,
};
export default meta;
type Story = StoryObj<typeof DsBottomSheet>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Reschedule lesson',
    snap: 60,
    children: 'Pick a new time — your tutor will confirm within a few hours.',
  },
};
