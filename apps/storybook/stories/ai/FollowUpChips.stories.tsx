import type { Meta, StoryObj } from '@storybook/react';
import { DsFollowUpChips } from '@acadaim/design-system';

const meta: Meta<typeof DsFollowUpChips> = {
  title: 'AI/FollowUpChips',
  component: DsFollowUpChips,
};
export default meta;
type Story = StoryObj<typeof DsFollowUpChips>;

export const Default: Story = {
  args: {
    chips: ['Show a worked example', 'Give me a practice question', 'Explain it more simply'],
  },
};
