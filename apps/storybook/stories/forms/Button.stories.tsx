import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsButton> = {
  title: 'Forms/Button',
  component: DsButton,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'accent'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsButton>;

export const Primary: Story = {
  args: { children: 'Book Free Trial', variant: 'primary', size: 'md' },
};

export const WithIcon: Story = {
  args: {
    children: 'Explore Subjects',
    variant: 'accent',
    icon: <DsIcon name="arrow-right" size={18} />,
    iconPosition: 'right',
  },
};

export const Disabled: Story = {
  args: { children: 'Book Free Trial', variant: 'primary', disabled: true },
};
