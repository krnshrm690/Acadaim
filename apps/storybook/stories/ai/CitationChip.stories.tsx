import type { Meta, StoryObj } from '@storybook/react';
import { DsCitationChip } from '@acadaim/design-system';

const meta: Meta<typeof DsCitationChip> = {
  title: 'AI/CitationChip',
  component: DsCitationChip,
};
export default meta;
type Story = StoryObj<typeof DsCitationChip>;

export const Default: Story = { args: { source: 'IB Mathematics AA syllabus', label: 'IB Mathematics AA syllabus' } };
