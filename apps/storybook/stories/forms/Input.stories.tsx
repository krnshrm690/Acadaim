import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DsInput } from '@acadaim/design-system';

const meta: Meta<typeof DsInput> = {
  title: 'Forms/Input',
  component: DsInput,
};
export default meta;
type Story = StoryObj<typeof DsInput>;

function Controlled() {
  const [value, setValue] = useState('');
  return (
    <DsInput
      label="Email"
      placeholder="you@example.com"
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

export const Default: Story = {
  render: () => <Controlled />,
};

export const WithError: Story = {
  args: { label: 'Email', value: 'not-an-email', error: 'Enter a valid email address.' },
};

export const WithHint: Story = {
  args: { label: 'Full name', placeholder: 'Jane Doe', hint: "As it appears on your child's school records." },
};
