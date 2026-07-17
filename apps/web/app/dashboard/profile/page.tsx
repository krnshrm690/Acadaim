import type { Metadata } from 'next';
import { ProfilePageClient } from './ProfilePageClient';

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Manage your Acadaim student profile.',
};

export default function DashboardProfilePage() {
  return <ProfilePageClient />;
}
