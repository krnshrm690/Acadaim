import type { Meta, StoryObj } from '@storybook/react';
import { DsBottomNav, DsIcon } from '@acadaim/design-system';

const meta: Meta<typeof DsBottomNav> = {
  title: 'Navigation/BottomNav',
  component: DsBottomNav,
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', height: 120 }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof DsBottomNav>;

export const Default: Story = {
  args: {
    activeKey: 'home',
    items: [
      { key: 'home', label: 'Home', icon: <DsIcon name="home" size={20} /> },
      { key: 'lessons', label: 'Lessons', icon: <DsIcon name="calendar" size={20} /> },
      { key: 'ai', label: 'AI', icon: <DsIcon name="sparkles" size={20} /> },
      { key: 'progress', label: 'Progress', icon: <DsIcon name="trending-up" size={20} /> },
      { key: 'profile', label: 'Profile', icon: <DsIcon name="user" size={20} /> },
    ],
  },
};
