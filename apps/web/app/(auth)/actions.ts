'use server';

import { prisma } from '@acadaim/db';
import { hashPassword } from '@acadaim/auth';
import { ForgotPasswordInputSchema, SignUpInputSchema, err, ok, type Result } from '@acadaim/types';

export async function signUp(input: unknown): Promise<Result<{ email: string }>> {
  const parsed = SignUpInputSchema.safeParse(input);
  if (!parsed.success) {
    return err({
      code: 'VALIDATION_FAILED',
      message: 'Check the highlighted fields.',
      fields: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, password, role } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return err({ code: 'CONFLICT', message: 'An account with this email already exists.' });
  }

  const passwordHash = await hashPassword(password);
  const account = await prisma.account.create({ data: {} });
  // `market` has no picker in this sign-up flow yet (Sprint 1.1 is auth-only);
  // defaulted until locale/market selection is built.
  await prisma.user.create({
    data: { accountId: account.id, email, name, role, market: 'US', passwordHash },
  });

  return ok({ email });
}

/**
 * UI-only stub — no email-delivery service exists yet (out of scope for
 * Sprint 1.1). Always resolves with a generic success, both because there's
 * nothing to send and so this endpoint can't be used to enumerate which
 * emails have accounts.
 */
export async function requestPasswordReset(input: unknown): Promise<Result<null>> {
  const parsed = ForgotPasswordInputSchema.safeParse(input);
  if (!parsed.success) {
    return err({
      code: 'VALIDATION_FAILED',
      message: 'Enter a valid email address.',
      fields: parsed.error.flatten().fieldErrors,
    });
  }

  return ok(null);
}
