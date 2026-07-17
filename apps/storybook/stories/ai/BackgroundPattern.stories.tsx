import type { Meta, StoryObj } from '@storybook/react';
import { DsBackgroundPattern } from '@acadaim/design-system';

const meta: Meta<typeof DsBackgroundPattern> = {
  title: 'AI/BackgroundPattern',
  component: DsBackgroundPattern,
  argTypes: {
    variant: { control: 'select', options: ['grid', 'dots', 'none'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsBackgroundPattern>;

export const Grid: Story = {
  args: { variant: 'grid', size: 24, style: { height: 160 } },
};

export const Dots: Story = {
  args: { variant: 'dots', size: 20, style: { height: 160 } },
};
