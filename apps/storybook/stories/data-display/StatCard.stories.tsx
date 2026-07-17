import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsStatCard } from '@acadaim/design-system';

const meta: Meta<typeof DsStatCard> = {
  title: 'Data Display/StatCard',
  component: DsStatCard,
};
export default meta;
type Story = StoryObj<typeof DsStatCard>;

export const Default: Story = {
  args: { value: '42,000+', label: 'Students taught worldwide', icon: <DsIcon name="globe" size={20} /> },
};

export const WithTrend: Story = {
  args: { value: '94%', label: 'Lesson completion rate', trend: 4 },
};

export const NegativeTrend: Story = {
  args: { value: '2.1%', label: 'Cancellation rate', trend: -0.8 },
};
