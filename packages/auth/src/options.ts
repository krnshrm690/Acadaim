import CredentialsProvider from 'next-auth/providers/credentials';
import type { NextAuthOptions } from 'next-auth';
import { prisma } from '@acadaim/db';
import { LoginInputSchema } from '@acadaim/types';
import { verifyPassword } from './password';
import './types';

/**
 * Credentials + JWT strategy, no adapter — Sprint 1.1 (Engineering
 * Architecture §5). No Prisma adapter is used deliberately: NextAuth's
 * adapter tables would collide with Acadaim's existing billing `Account`
 * model name, so sessions are self-contained signed JWTs and `packages/db`
 * is only consulted inside `authorize`.
 */
export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = LoginInputSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
        if (!user || !user.passwordHash || user.status !== 'active') return null;

        const valid = await verifyPassword(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          accountId: user.accountId,
          role: user.role,
          email: user.email,
          name: user.name,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.accountId = user.accountId;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.userId;
      session.user.accountId = token.accountId;
      session.user.role = token.role;
      return session;
    },
  },
};
