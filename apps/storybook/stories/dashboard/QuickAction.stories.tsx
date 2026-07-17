import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsQuickAction } from '@acadaim/design-system';

const meta: Meta<typeof DsQuickAction> = {
  title: 'Dashboard/QuickAction',
  component: DsQuickAction,
};
export default meta;
type Story = StoryObj<typeof DsQuickAction>;

export const Default: Story = {
  args: { label: 'Book a lesson', icon: <DsIcon name="calendar-plus" size={20} /> },
};

export const Primary: Story = {
  args: { label: 'Ask AI', icon: <DsIcon name="sparkles" size={20} />, tone: 'primary' },
};
