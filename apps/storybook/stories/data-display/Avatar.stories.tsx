import type { Meta, StoryObj } from '@storybook/react';
import { DsAvatar } from '@acadaim/design-system';

const meta: Meta<typeof DsAvatar> = {
  title: 'Data Display/Avatar',
  component: DsAvatar,
};
export default meta;
type Story = StoryObj<typeof DsAvatar>;

export const Initials: Story = { args: { name: 'Elena Petrova', size: 48 } };
export const WithStatus: Story = { args: { name: 'Elena Petrova', size: 48, status: 'online' } };
