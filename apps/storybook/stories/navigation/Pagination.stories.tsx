import type { Meta, StoryObj } from '@storybook/react';
import { DsPagination } from '@acadaim/design-system';

const meta: Meta<typeof DsPagination> = {
  title: 'Navigation/Pagination',
  component: DsPagination,
};
export default meta;
type Story = StoryObj<typeof DsPagination>;

export const Default: Story = { args: { page: 2, totalPages: 5 } };
