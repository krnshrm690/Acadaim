'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useCallback } from 'react';

/**
 * Authenticated visitors go to the booking form pre-selected for this tutor
 * (Sprint 1.5); guests are sent to sign up first.
 */
export function useBookTrialCta(tutorId: string) {
  const router = useRouter();
  const { status } = useSession();

  return useCallback(() => {
    router.push(status === 'authenticated' ? `/book?tutorId=${tutorId}` : '/signup');
  }, [router, status, tutorId]);
}
