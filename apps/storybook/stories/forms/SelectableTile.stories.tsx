import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsSelectableTile } from '@acadaim/design-system';

const meta: Meta<typeof DsSelectableTile> = {
  title: 'Forms/SelectableTile',
  component: DsSelectableTile,
};
export default meta;
type Story = StoryObj<typeof DsSelectableTile>;

export const Unselected: Story = {
  args: { children: 'Mathematics', icon: <DsIcon name="sigma" size={20} />, selected: false },
};

export const Selected: Story = {
  args: { children: 'Physics', icon: <DsIcon name="atom" size={20} />, selected: true },
};

export const Column: Story = {
  args: { children: 'Chemistry', icon: <DsIcon name="flask-conical" size={24} />, align: 'column' },
};
