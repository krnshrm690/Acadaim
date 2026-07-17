import type { Meta, StoryObj } from '@storybook/react';
import { DsTestimonial } from '@acadaim/design-system';

const meta: Meta<typeof DsTestimonial> = {
  title: 'Education/Testimonial',
  component: DsTestimonial,
};
export default meta;
type Story = StoryObj<typeof DsTestimonial>;

export const Default: Story = {
  args: {
    quote:
      "My daughter's confidence in maths changed completely within a month. The weekly reports mean I always know how she's doing.",
    name: 'Sarah M.',
    role: 'Parent · Toronto',
  },
};
