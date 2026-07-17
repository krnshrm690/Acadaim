import type { Meta, StoryObj } from '@storybook/react';
import { DsIcon, DsSubjectCard } from '@acadaim/design-system';

const meta: Meta<typeof DsSubjectCard> = {
  title: 'Education/SubjectCard',
  component: DsSubjectCard,
};
export default meta;
type Story = StoryObj<typeof DsSubjectCard>;

export const Default: Story = {
  args: {
    icon: <DsIcon name="sigma" size={24} />,
    name: 'Mathematics',
    description: 'Arithmetic through calculus, across IB, A-Level, AP and national curricula.',
    tutorCount: 340,
  },
};
