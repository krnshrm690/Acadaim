import { z } from 'zod';

/**
 * Sprint 1.1 — Authentication contract schemas. These mirror the forms in
 * apps/web's (auth) route group; packages/auth's CredentialsProvider parses
 * the same LoginInputSchema server-side.
 */

export const PASSWORD_MIN_LENGTH = 8;

export const EmailSchema = z
  .string()
  .trim()
  .min(1, 'Enter your email address.')
  .email('Enter a valid email address.');

export const PasswordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`);

export const LoginInputSchema = z.object({
  email: EmailSchema,
  password: z.string().min(1, 'Enter your password.'),
});
export type LoginInput = z.infer<typeof LoginInputSchema>;

export const SignUpRoleSchema = z.enum(['student', 'parent', 'teacher'], {
  errorMap: () => ({ message: 'Choose an account type.' }),
});
export type SignUpRole = z.infer<typeof SignUpRoleSchema>;

export const SignUpInputSchema = z
  .object({
    name: z.string().trim().min(1, 'Enter your full name.'),
    email: EmailSchema,
    password: PasswordSchema,
    confirmPassword: z.string(),
    role: SignUpRoleSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });
export type SignUpInput = z.infer<typeof SignUpInputSchema>;

export const ForgotPasswordInputSchema = z.object({
  email: EmailSchema,
});
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordInputSchema>;
