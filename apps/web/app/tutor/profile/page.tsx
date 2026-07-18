import type { Metadata } from 'next';
import { TutorProfilePageClient } from './TutorProfilePageClient';

export const metadata: Metadata = {
  title: 'Tutor Profile',
  description: 'Edit your public tutor profile and weekly availability on Acadaim.',
};

export default function TutorProfilePage() {
  return <TutorProfilePageClient />;
}
