'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { DsButton, DsCard, DsInput } from '@acadaim/design-system';
import { ForgotPasswordInputSchema } from '@acadaim/types';
import { requestPasswordReset } from '../actions';
import { AuthAlert } from '../AuthAlert';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = ForgotPasswordInputSchema.safeParse({ email });
    if (!parsed.success) {
      setFieldError(parsed.error.flatten().fieldErrors.email?.[0]);
      return;
    }
    setFieldError(undefined);
    setIsSubmitting(true);

    const result = await requestPasswordReset(parsed.data);

    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(result.error.message);
      return;
    }

    setIsSubmitted(true);
  }

  return (
    <DsCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <div>
          <h1
            style={{
              font: 'var(--text-h2)',
              color: 'var(--text-primary)',
              margin: '0 0 var(--space-2)',
            }}
          >
            Reset your password
          </h1>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
            Enter your email and we&apos;ll send you a link to reset it.
          </p>
        </div>

        {isSubmitted ? (
          <AuthAlert tone="success">
            If an account exists for that email, a reset link is on its way.
          </AuthAlert>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}
          >
            {formError ? <AuthAlert tone="danger">{formError}</AuthAlert> : null}

            <DsInput
              label="Email"
              aria-label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={fieldError}
              required
              disabled={isSubmitting}
            />

            <DsButton type="submit" variant="accent" size="lg" fullWidth disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send reset link'}
            </DsButton>
          </form>
        )}

        <p
          style={{
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            margin: 0,
          }}
        >
          <Link href="/login" style={{ color: 'var(--text-link)' }}>
            Back to sign in
          </Link>
        </p>
      </div>
    </DsCard>
  );
}
