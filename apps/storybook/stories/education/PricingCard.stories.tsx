import type { Meta, StoryObj } from '@storybook/react';
import { DsPricingCard } from '@acadaim/design-system';

const meta: Meta<typeof DsPricingCard> = {
  title: 'Education/PricingCard',
  component: DsPricingCard,
};
export default meta;
type Story = StoryObj<typeof DsPricingCard>;

export const Standard: Story = {
  args: {
    name: 'Trial',
    price: 0,
    period: 'first lesson',
    description: 'Try Acadaim, risk-free',
    features: ['1 trial lesson', 'Choose any tutor', 'No commitment', 'No card required'],
    ctaLabel: 'Book Trial',
  },
};

export const Highlighted: Story = {
  args: {
    name: 'Growth',
    price: 129,
    description: 'Consistent weekly progress',
    highlighted: true,
    features: ['4 lessons / month', 'Weekly progress reports', 'AI study planner', 'Priority support'],
    ctaLabel: 'Start Growth',
  },
};
