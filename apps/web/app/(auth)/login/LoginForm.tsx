'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useState, type FormEvent } from 'react';
import { DsButton, DsCard, DsInput } from '@acadaim/design-system';
import { LoginInputSchema } from '@acadaim/types';
import { AuthAlert } from '../AuthAlert';

type FieldErrors = Partial<Record<'email' | 'password', string>>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/student';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = LoginInputSchema.safeParse({ email, password });
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      setFieldErrors({ email: errors.email?.[0], password: errors.password?.[0] });
      return;
    }
    setFieldErrors({});
    setIsSubmitting(true);

    const result = await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });

    setIsSubmitting(false);

    if (!result || result.error) {
      setFormError('Incorrect email or password. Please try again.');
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <DsCard>
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
      >
        <div>
          <h1
            style={{
              font: 'var(--text-h2)',
              color: 'var(--text-primary)',
              margin: '0 0 var(--space-2)',
            }}
          >
            Sign in
          </h1>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
            Welcome back to Acadaim.
          </p>
        </div>

        {formError ? <AuthAlert tone="danger">{formError}</AuthAlert> : null}

        <DsInput
          label="Email"
          aria-label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          required
          disabled={isSubmitting}
        />
        <DsInput
          label="Password"
          aria-label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          required
          disabled={isSubmitting}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            href="/forgot-password"
            style={{ font: 'var(--text-body-sm)', color: 'var(--text-link)' }}
          >
            Forgot password?
          </Link>
        </div>

        <DsButton type="submit" variant="accent" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </DsButton>

        <p
          style={{
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            margin: 0,
          }}
        >
          New to Acadaim?{' '}
          <Link href="/signup" style={{ color: 'var(--text-link)' }}>
            Create an account
          </Link>
        </p>
      </form>
    </DsCard>
  );
}
