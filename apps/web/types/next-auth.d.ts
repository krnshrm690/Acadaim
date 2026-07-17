import type { Role } from '@acadaim/types';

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
