import type { Meta, StoryObj } from '@storybook/react';
import { DsLessonCard } from '@acadaim/design-system';

const meta: Meta<typeof DsLessonCard> = {
  title: 'Education/LessonCard',
  component: DsLessonCard,
  argTypes: {
    status: { control: 'select', options: ['upcoming', 'completed', 'cancelled'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsLessonCard>;

export const Upcoming: Story = {
  args: { subject: 'Calculus', tutor: 'Elena Petrova', time: '4:00 PM', date: 'Today', status: 'upcoming' },
};

export const Completed: Story = {
  args: { subject: 'Organic Chemistry', tutor: 'James Okafor', time: '2:00 PM', date: 'Yesterday', status: 'completed' },
};
