import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DsSelect } from '@acadaim/design-system';

const meta: Meta<typeof DsSelect> = {
  title: 'Forms/Select',
  component: DsSelect,
};
export default meta;
type Story = StoryObj<typeof DsSelect>;

const OPTIONS = [
  { value: 'math', label: 'Mathematics' },
  { value: 'physics', label: 'Physics' },
  { value: 'chemistry', label: 'Chemistry' },
];

function Controlled() {
  const [value, setValue] = useState('math');
  return <DsSelect label="Subject" options={OPTIONS} value={value} onChange={setValue} />;
}

export const Default: Story = {
  render: () => <Controlled />,
};

export const Placeholder: Story = {
  args: { label: 'Subject', options: OPTIONS, placeholder: 'Choose a subject…' },
};
