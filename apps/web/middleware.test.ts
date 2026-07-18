// @vitest-environment node
//
// Edge middleware never runs in a DOM — and jsdom's polyfilled
// `crypto.subtle` can't derive the JWE encryption key next-auth/jwt needs,
// so this suite runs under Vitest's real Node environment instead.
import { NextRequest } from 'next/server';
import { encode } from 'next-auth/jwt';
import { beforeAll, describe, expect, it } from 'vitest';
import { config, middleware } from './middleware';

const SECRET = 'sprint-1.1-test-secret';

beforeAll(() => {
  process.env.NEXTAUTH_SECRET = SECRET;
});

async function authedRequest(pathname: string): Promise<NextRequest> {
  const token = await encode({
    token: { sub: 'user-1', userId: 'user-1', accountId: 'account-1', role: 'student' },
    secret: SECRET,
  });
  return new NextRequest(new URL(pathname, 'http://localhost:3000'), {
    headers: { cookie: `next-auth.session-token=${token}` },
  });
}

describe('middleware', () => {
  it('passes unrelated routes through unmodified', async () => {
    const request = new NextRequest(new URL('/trial', 'http://localhost:3000'));
    const response = await middleware(request);

    expect(response.headers.get('x-middleware-next')).toBe('1');
    expect(response.status).toBe(200);
  });

  it('redirects an unauthenticated request for a protected (app) route to /login with a callbackUrl', async () => {
    const request = new NextRequest(new URL('/student', 'http://localhost:3000'));
    const response = await middleware(request);

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get('location') ?? '');
    expect(location.pathname).toBe('/login');
    expect(location.searchParams.get('callbackUrl')).toBe('/student');
  });

  it('lets an authenticated request through to a protected (app) route', async () => {
    const request = await authedRequest('/student');
    const response = await middleware(request);

    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('redirects an unauthenticated request for /dashboard to /login with a callbackUrl', async () => {
    const request = new NextRequest(new URL('/dashboard/bookings', 'http://localhost:3000'));
    const response = await middleware(request);

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get('location') ?? '');
    expect(location.pathname).toBe('/login');
    expect(location.searchParams.get('callbackUrl')).toBe('/dashboard/bookings');
  });

  it('lets an authenticated request through to /dashboard', async () => {
    const request = await authedRequest('/dashboard');
    const response = await middleware(request);

    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('redirects an unauthenticated request for /tutor to /login with a callbackUrl', async () => {
    const request = new NextRequest(new URL('/tutor/students', 'http://localhost:3000'));
    const response = await middleware(request);

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get('location') ?? '');
    expect(location.pathname).toBe('/login');
    expect(location.searchParams.get('callbackUrl')).toBe('/tutor/students');
  });

  it('lets an authenticated request through to /tutor', async () => {
    const request = await authedRequest('/tutor');
    const response = await middleware(request);

    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('lets an unauthenticated request reach /login', async () => {
    const request = new NextRequest(new URL('/login', 'http://localhost:3000'));
    const response = await middleware(request);

    expect(response.headers.get('x-middleware-next')).toBe('1');
  });

  it('redirects an already-authenticated request away from /login to /student', async () => {
    const request = await authedRequest('/login');
    const response = await middleware(request);

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get('location') ?? '');
    expect(location.pathname).toBe('/student');
  });
});

describe('middleware route matcher', () => {
  const matcher = new RegExp(`^${config.matcher[0]}$`);

  it('matches product and marketing routes', () => {
    for (const path of [
      '/',
      '/trial',
      '/login',
      '/signup',
      '/forgot-password',
      '/student',
      '/dashboard',
      '/dashboard/bookings',
      '/tutor',
      '/tutor/students',
      '/ds-check',
    ]) {
      expect(matcher.test(path), path).toBe(true);
    }
  });

  it('excludes API routes and Next internals so they skip the gate', () => {
    for (const path of [
      '/api/stripe',
      '/api/auth/session',
      '/_next/static/chunk.js',
      '/_next/image',
      '/favicon.ico',
    ]) {
      expect(matcher.test(path), path).toBe(false);
    }
  });
});
