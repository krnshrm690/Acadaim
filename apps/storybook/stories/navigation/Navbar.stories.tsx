import type { Meta, StoryObj } from '@storybook/react';
import { DsButton, DsNavbar } from '@acadaim/design-system';

const meta: Meta<typeof DsNavbar> = {
  title: 'Navigation/Navbar',
  component: DsNavbar,
};
export default meta;
type Story = StoryObj<typeof DsNavbar>;

const LINKS = [
  { label: 'Subjects', href: '#' },
  { label: 'Tutors', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
];

export const Solid: Story = {
  args: {
    logo: <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>Acadaim</span>,
    links: LINKS,
    cta: <DsButton variant="accent" size="sm">Book Trial</DsButton>,
    transparent: false,
  },
};
