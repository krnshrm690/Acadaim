import type { Meta, StoryObj } from '@storybook/react';
import { DsAIPanel } from '@acadaim/design-system';

const meta: Meta<typeof DsAIPanel> = {
  title: 'Dashboard/AIPanel',
  component: DsAIPanel,
};
export default meta;
type Story = StoryObj<typeof DsAIPanel>;

export const Closed: Story = { args: { open: false } };

export const Open: Story = {
  args: {
    open: true,
    messages: [
      { role: 'user', text: 'Can you explain the chain rule?' },
      {
        role: 'assistant',
        text: 'The chain rule lets you differentiate a composite function — start with the outer function, then multiply by the derivative of the inner one.',
      },
    ],
  },
};
