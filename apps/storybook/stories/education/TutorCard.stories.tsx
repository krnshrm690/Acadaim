import type { Meta, StoryObj } from '@storybook/react';
import { DsTutorCard } from '@acadaim/design-system';

const meta: Meta<typeof DsTutorCard> = {
  title: 'Education/TutorCard',
  component: DsTutorCard,
};
export default meta;
type Story = StoryObj<typeof DsTutorCard>;

export const Verified: Story = {
  args: {
    name: 'Elena Petrova',
    subjects: ['Mathematics', 'Physics'],
    rating: 4.9,
    reviews: 212,
    experience: 8,
    languages: ['English', 'Russian'],
    rate: 32,
    verified: true,
  },
};
