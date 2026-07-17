import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsIcon> = {
  title: 'Core/Icon',
  component: DsIcon,
};
export default meta;
type Story = StoryObj<typeof DsIcon>;

export const Default: Story = { args: { name: 'sparkles', size: 24 } };
export const Colored: Story = { args: { name: 'shield-check', size: 24, color: 'var(--brand-accent)' } };
