import { Suspense } from 'react';
import type { Metadata } from 'next';
import { TutorsPageClient } from './TutorsPageClient';

export const metadata: Metadata = {
  title: 'Find a Tutor',
  description: 'Browse verified tutors by subject, country, language, price, and more on Acadaim.',
};

export default function TutorsPage() {
  return (
    <Suspense fallback={null}>
      <TutorsPageClient />
    </Suspense>
  );
}
