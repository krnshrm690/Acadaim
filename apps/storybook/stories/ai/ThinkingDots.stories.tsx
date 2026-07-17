import type { Meta, StoryObj } from '@storybook/react';
import { DsThinkingDots } from '@acadaim/design-system';

const meta: Meta<typeof DsThinkingDots> = {
  title: 'AI/ThinkingDots',
  component: DsThinkingDots,
};
export default meta;
type Story = StoryObj<typeof DsThinkingDots>;

export const Default: Story = { args: { label: 'Thinking' } };
