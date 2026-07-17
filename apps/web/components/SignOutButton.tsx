'use client';

import { signOut } from 'next-auth/react';
import { DsButton } from '@acadaim/design-system';

export function SignOutButton() {
  return (
    <DsButton variant="outline" size="sm" onClick={() => signOut({ callbackUrl: '/' })}>
      Sign out
    </DsButton>
  );
}
