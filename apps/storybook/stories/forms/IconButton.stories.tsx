import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsIconButton } from '@acadaim/design-system';

const meta: Meta<typeof DsIconButton> = {
  title: 'Forms/IconButton',
  component: DsIconButton,
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    variant: { control: 'select', options: ['ghost', 'filled'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsIconButton>;

export const Default: Story = {
  args: { icon: <DsIcon name="bell" size={20} />, label: 'Notifications', variant: 'ghost', size: 'md' },
};

export const Filled: Story = {
  args: { icon: <DsIcon name="settings" size={20} />, label: 'Settings', variant: 'filled', size: 'md' },
};
