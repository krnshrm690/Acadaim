'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useState, type FormEvent } from 'react';
import { DsButton, DsCard, DsInput, DsSelect } from '@acadaim/design-system';
import { SignUpInputSchema, SignUpRoleSchema, type SignUpRole } from '@acadaim/types';
import { signUp } from '../actions';
import { AuthAlert } from '../AuthAlert';

type FieldErrors = Partial<
  Record<'name' | 'email' | 'password' | 'confirmPassword' | 'role', string>
>;

const ROLE_OPTIONS = [
  { value: 'student', label: 'Student' },
  { value: 'parent', label: 'Parent' },
  { value: 'teacher', label: 'Teacher / Tutor' },
];

export function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleFromQuery = SignUpRoleSchema.safeParse(searchParams.get('role'));

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<SignUpRole | ''>(
    roleFromQuery.success ? roleFromQuery.data : '',
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const parsed = SignUpInputSchema.safeParse({ name, email, password, confirmPassword, role });
    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: errors.name?.[0],
        email: errors.email?.[0],
        password: errors.password?.[0],
        confirmPassword: errors.confirmPassword?.[0],
        role: errors.role?.[0],
      });
      return;
    }
    setFieldErrors({});
    setIsSubmitting(true);

    const result = await signUp(parsed.data);

    if (!result.ok) {
      setIsSubmitting(false);
      if (result.error.fields) {
        setFieldErrors({
          name: result.error.fields.name?.[0],
          email: result.error.fields.email?.[0],
          password: result.error.fields.password?.[0],
          confirmPassword: result.error.fields.confirmPassword?.[0],
          role: result.error.fields.role?.[0],
        });
      }
      setFormError(result.error.message);
      return;
    }

    const signInResult = await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });

    setIsSubmitting(false);

    if (!signInResult || signInResult.error) {
      // Account created but the follow-up sign-in call failed — send them to
      // /login instead of silently retrying.
      router.push('/login');
      return;
    }

    router.push('/student');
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
            Create your account
          </h1>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', margin: 0 }}>
            Join Acadaim in a couple of minutes.
          </p>
        </div>

        {formError ? <AuthAlert tone="danger">{formError}</AuthAlert> : null}

        <DsInput
          label="Full name"
          aria-label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={fieldErrors.name}
          required
          disabled={isSubmitting}
        />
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
        <DsSelect
          label="I am a…"
          placeholder="Choose an account type"
          options={ROLE_OPTIONS}
          value={role}
          onChange={(value) => setRole(value as SignUpRole)}
          disabled={isSubmitting}
        />
        {fieldErrors.role ? (
          <p
            style={{
              font: 'var(--text-caption)',
              color: 'var(--danger-700)',
              margin: 'calc(var(--space-2) * -1) 0 0',
            }}
          >
            {fieldErrors.role}
          </p>
        ) : null}
        <DsInput
          label="Password"
          aria-label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          hint="At least 8 characters."
          required
          disabled={isSubmitting}
        />
        <DsInput
          label="Confirm password"
          aria-label="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldErrors.confirmPassword}
          required
          disabled={isSubmitting}
        />

        <DsButton type="submit" variant="accent" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </DsButton>

        <p
          style={{
            font: 'var(--text-body-sm)',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            margin: 0,
          }}
        >
          Already have an account?{' '}
          <Link href="/login" style={{ color: 'var(--text-link)' }}>
            Sign in
          </Link>
        </p>
      </form>
    </DsCard>
  );
}
