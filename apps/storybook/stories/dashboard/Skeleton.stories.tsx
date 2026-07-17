import type { Meta, StoryObj } from '@storybook/react';
import { DsSkeleton } from '@acadaim/design-system';

const meta: Meta<typeof DsSkeleton> = {
  title: 'Dashboard/Skeleton',
  component: DsSkeleton,
};
export default meta;
type Story = StoryObj<typeof DsSkeleton>;

export const Line: Story = { args: { width: 240, height: 16 } };
export const Block: Story = { args: { width: '100%', height: 120, radius: 'var(--radius-card)' } };
