import type { Meta, StoryObj } from '@storybook/react';
import { DsChart } from '@acadaim/design-system';

const meta: Meta<typeof DsChart> = {
  title: 'Dashboard/Chart',
  component: DsChart,
  argTypes: {
    type: { control: 'select', options: ['area', 'line', 'bar', 'donut'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsChart>;

const WEEKLY = [
  { label: 'Mon', value: 12 },
  { label: 'Tue', value: 18 },
  { label: 'Wed', value: 14 },
  { label: 'Thu', value: 22 },
  { label: 'Fri', value: 19 },
];

export const Area: Story = { args: { type: 'area', data: WEEKLY, series: ['value'], ariaLabel: 'Weekly lesson activity' } };
export const Bar: Story = { args: { type: 'bar', data: WEEKLY, series: ['value'], ariaLabel: 'Weekly lesson activity' } };
