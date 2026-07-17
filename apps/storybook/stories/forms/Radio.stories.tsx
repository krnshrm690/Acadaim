import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DsRadio } from '@acadaim/design-system';

const meta: Meta<typeof DsRadio> = {
  title: 'Forms/Radio',
  component: DsRadio,
};
export default meta;
type Story = StoryObj<typeof DsRadio>;

function Controlled() {
  const [checked, setChecked] = useState(true);
  return <DsRadio label="Weekly lessons" checked={checked} onChange={setChecked} />;
}

export const Default: Story = {
  render: () => <Controlled />,
};

export const Disabled: Story = {
  args: { label: 'Weekly lessons', checked: false, disabled: true },
};
