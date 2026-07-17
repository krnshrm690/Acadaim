import type { Role } from '@acadaim/types';

/**
 * Augmented independently in apps/web/types/next-auth.d.ts too — packages/auth
 * and apps/web each run their own isolated `tsc --noEmit` (Turborepo
 * per-package typecheck), so there is no single shared global .d.ts.
 */
declare module 'next-auth' {
  interface User {
    id: string;
    accountId: string;
    role: Role;
  }

  interface Session {
    user: {
      id: string;
      accountId: string;
      role: Role;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    userId: string;
    accountId: string;
    role: Role;
  }
}
