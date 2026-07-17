import type { Meta, StoryObj } from '@storybook/react';
import { DsAccordion } from '@acadaim/design-system';

const meta: Meta<typeof DsAccordion> = {
  title: 'Data Display/Accordion',
  component: DsAccordion,
};
export default meta;
type Story = StoryObj<typeof DsAccordion>;

export const Default: Story = {
  args: {
    items: [
      {
        question: 'How does trial booking work?',
        answer: 'Pick a subject and tutor, then choose a time. No payment is required for your first lesson.',
      },
      {
        question: 'Can I change tutors later?',
        answer: 'Yes, anytime from your dashboard — there is no penalty for switching.',
      },
      {
        question: 'How are tutors verified?',
        answer: 'Every tutor completes an identity check, a credential review, and a live teaching assessment.',
      },
    ],
  },
};
