import type { Meta, StoryObj } from '@storybook/react';
import { DsAnalyticsCard, DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsAnalyticsCard> = {
  title: 'Dashboard/AnalyticsCard',
  component: DsAnalyticsCard,
};
export default meta;
type Story = StoryObj<typeof DsAnalyticsCard>;

export const Up: Story = {
  args: { label: 'Trial bookings', value: 128, previous: 104, trend: 23, period: 'vs. last month', icon: <DsIcon name="calendar-check" size={20} /> },
};

export const Down: Story = {
  args: { label: 'Churn', value: '3.2%', previous: '4.1%', trend: -22, period: 'vs. last month' },
};
