import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsDialog } from '@acadaim/design-system';

const meta: Meta<typeof DsDialog> = {
  title: 'Feedback/Dialog',
  component: DsDialog,
};
export default meta;
type Story = StoryObj<typeof DsDialog>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Cancel lesson?',
    children: 'Elena Petrova will be notified. You can rebook any time before the lesson starts.',
    footer: (
      <>
        <DsButton variant="ghost">Keep lesson</DsButton>
        <DsButton variant="primary">Cancel lesson</DsButton>
      </>
    ),
  },
};
