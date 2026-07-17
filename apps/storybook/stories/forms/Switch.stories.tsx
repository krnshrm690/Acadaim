import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DsSwitch } from '@acadaim/design-system';

const meta: Meta<typeof DsSwitch> = {
  title: 'Forms/Switch',
  component: DsSwitch,
};
export default meta;
type Story = StoryObj<typeof DsSwitch>;

function Controlled() {
  const [checked, setChecked] = useState(true);
  return <DsSwitch label="Push notifications" checked={checked} onChange={setChecked} />;
}

export const Default: Story = {
  render: () => <Controlled />,
};

export const Disabled: Story = {
  args: { label: 'Push notifications', checked: false, disabled: true },
};
