import type { Meta, StoryObj } from '@storybook/react';
import { DsProgressBar } from '@acadaim/design-system';

const meta: Meta<typeof DsProgressBar> = {
  title: 'Data Display/ProgressBar',
  component: DsProgressBar,
  argTypes: {
    tone: { control: 'select', options: ['accent', 'secondary', 'primary'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsProgressBar>;

export const Default: Story = { args: { value: 68, label: 'Calculus mastery', tone: 'accent' } };
export const NoValueLabel: Story = { args: { value: 40, showValue: false } };
