'use client';

import { WelcomeHeader as SharedWelcomeHeader } from '@/components/dashboard/WelcomeHeader';

export function WelcomeHeader({ name }: { name: string }) {
  return (
    <SharedWelcomeHeader
      name={name}
      fallbackName="Student"
      subtitle="Here&apos;s what&apos;s happening with your learning."
    />
  );
}
