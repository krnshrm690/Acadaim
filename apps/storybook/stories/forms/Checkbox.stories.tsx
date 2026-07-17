import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DsCheckbox } from '@acadaim/design-system';

const meta: Meta<typeof DsCheckbox> = {
  title: 'Forms/Checkbox',
  component: DsCheckbox,
};
export default meta;
type Story = StoryObj<typeof DsCheckbox>;

function Controlled() {
  const [checked, setChecked] = useState(true);
  return <DsCheckbox label="Email me weekly progress reports" checked={checked} onChange={setChecked} />;
}

export const Default: Story = {
  render: () => <Controlled />,
};

export const Disabled: Story = {
  args: { label: 'Email me weekly progress reports', checked: false, disabled: true },
};
