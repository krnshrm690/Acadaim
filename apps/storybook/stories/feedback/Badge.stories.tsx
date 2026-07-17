import type { Meta, StoryObj } from '@storybook/react';
import { DsBadge } from '@acadaim/design-system';

const meta: Meta<typeof DsBadge> = {
  title: 'Feedback/Badge',
  component: DsBadge,
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'brand', 'accent', 'success', 'warning', 'danger'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsBadge>;

export const Neutral: Story = { args: { children: 'Draft', tone: 'neutral' } };
export const Accent: Story = { args: { children: 'Verified by Acadaim', tone: 'accent' } };
export const Success: Story = { args: { children: 'Active', tone: 'success' } };
export const Danger: Story = { args: { children: 'Overdue', tone: 'danger' } };
