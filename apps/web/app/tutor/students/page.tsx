import type { Metadata } from 'next';
import { StudentsPageClient } from './StudentsPageClient';

export const metadata: Metadata = {
  title: 'Students',
  description: 'Your students and their progress on Acadaim.',
};

export default function TutorStudentsPage() {
  return <StudentsPageClient />;
}
