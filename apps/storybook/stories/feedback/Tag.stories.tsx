import type { Meta, StoryObj } from '@storybook/react';
import { DsTag } from '@acadaim/design-system';

const meta: Meta<typeof DsTag> = {
  title: 'Feedback/Tag',
  component: DsTag,
};
export default meta;
type Story = StoryObj<typeof DsTag>;

export const Default: Story = { args: { children: 'IB', selected: false } };
export const Selected: Story = { args: { children: 'A-Level', selected: true } };
