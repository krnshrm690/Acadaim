import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsTooltip } from '@acadaim/design-system';

const meta: Meta<typeof DsTooltip> = {
  title: 'Feedback/Tooltip',
  component: DsTooltip,
  argTypes: {
    side: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
};
export default meta;
type Story = StoryObj<typeof DsTooltip>;

export const Default: Story = {
  args: {
    content: 'Every tutor is identity-checked and credential-reviewed.',
    side: 'top',
    children: <DsButton variant="ghost">Verified tutor</DsButton>,
  },
};
