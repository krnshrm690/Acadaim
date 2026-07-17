import { describe, expect, it } from 'vitest';
import {
  ForgotPasswordInputSchema,
  LoginInputSchema,
  PASSWORD_MIN_LENGTH,
  SignUpInputSchema,
} from './auth';

describe('LoginInputSchema', () => {
  it('accepts a well-formed email and non-empty password', () => {
    const result = LoginInputSchema.safeParse({
      email: 'Student@Acadaim.dev',
      password: 'anything',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = LoginInputSchema.safeParse({ email: 'not-an-email', password: 'anything' });
    expect(result.success).toBe(false);
  });

  it('rejects an empty password', () => {
    const result = LoginInputSchema.safeParse({ email: 'student@acadaim.dev', password: '' });
    expect(result.success).toBe(false);
  });
});

describe('SignUpInputSchema', () => {
  const valid = {
    name: 'Alex M.',
    email: 'alex@acadaim.dev',
    password: 'correct horse',
    confirmPassword: 'correct horse',
    role: 'student' as const,
  };

  it('accepts a fully valid sign-up payload', () => {
    expect(SignUpInputSchema.safeParse(valid).success).toBe(true);
  });

  it(`rejects a password shorter than ${PASSWORD_MIN_LENGTH} characters`, () => {
    const result = SignUpInputSchema.safeParse({
      ...valid,
      password: 'short',
      confirmPassword: 'short',
    });
    expect(result.success).toBe(false);
  });

  it('rejects mismatched password confirmation and attaches the error to confirmPassword', () => {
    const result = SignUpInputSchema.safeParse({ ...valid, confirmPassword: 'different password' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.confirmPassword).toBeDefined();
    }
  });

  it('rejects an empty name', () => {
    const result = SignUpInputSchema.safeParse({ ...valid, name: '   ' });
    expect(result.success).toBe(false);
  });

  it('rejects a role outside the sign-up-eligible set (e.g. admin)', () => {
    const result = SignUpInputSchema.safeParse({ ...valid, role: 'admin' });
    expect(result.success).toBe(false);
  });
});

describe('ForgotPasswordInputSchema', () => {
  it('accepts a valid email', () => {
    expect(ForgotPasswordInputSchema.safeParse({ email: 'alex@acadaim.dev' }).success).toBe(true);
  });

  it('rejects a missing email', () => {
    expect(ForgotPasswordInputSchema.safeParse({ email: '' }).success).toBe(false);
  });
});
