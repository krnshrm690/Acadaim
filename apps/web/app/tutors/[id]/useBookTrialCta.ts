'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useCallback } from 'react';

/**
 * Sprint 1.4 scope: no booking flow exists yet. Authenticated visitors go to
 * the (stubbed) /book route; guests are sent to sign up first.
 */
export function useBookTrialCta() {
  const router = useRouter();
  const { status } = useSession();

  return useCallback(() => {
    router.push(status === 'authenticated' ? '/book' : '/signup');
  }, [router, status]);
}
