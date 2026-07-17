import type { Meta, StoryObj } from '@storybook/react';
import { DsBreadcrumbs } from '@acadaim/design-system';

const meta: Meta<typeof DsBreadcrumbs> = {
  title: 'Navigation/Breadcrumbs',
  component: DsBreadcrumbs,
};
export default meta;
type Story = StoryObj<typeof DsBreadcrumbs>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Subjects', href: '#' },
      { label: 'Mathematics', href: '#' },
      { label: 'Calculus' },
    ],
  },
};
