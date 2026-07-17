import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsSidebar } from '@acadaim/design-system';

const meta: Meta<typeof DsSidebar> = {
  title: 'Navigation/Sidebar',
  component: DsSidebar,
};
export default meta;
type Story = StoryObj<typeof DsSidebar>;

const ITEMS = [
  { key: 'home', label: 'Home', icon: <DsIcon name="home" size={20} />, active: true },
  { key: 'lessons', label: 'Lessons', icon: <DsIcon name="calendar" size={20} /> },
  { key: 'ai', label: 'AI Tutor', icon: <DsIcon name="sparkles" size={20} /> },
  { key: 'divider-1', label: '', divider: true },
  { key: 'settings', label: 'Settings', icon: <DsIcon name="settings" size={20} /> },
];

export const Expanded: Story = {
  args: { brand: 'Acadaim', items: ITEMS, activeKey: 'home' },
};

export const Collapsed: Story = {
  args: { brand: 'Acadaim', items: ITEMS, activeKey: 'home', collapsed: true },
};
