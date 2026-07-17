import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { config, middleware } from './middleware';

describe('middleware', () => {
  it('passes every request through unmodified (no auth gate exists yet)', () => {
    const request = new NextRequest(new URL('/trial', 'http://localhost:3000'));
    const response = middleware(request);

    // NextResponse.next() is a pass-through marker, not a redirect/rewrite.
    expect(response.headers.get('x-middleware-next')).toBe('1');
    expect(response.status).toBe(200);
  });
});

describe('middleware route matcher', () => {
  const matcher = new RegExp(`^${config.matcher[0]}$`);

  it('matches product and marketing routes', () => {
    for (const path of ['/', '/trial', '/login', '/student', '/ds-check']) {
      expect(matcher.test(path), path).toBe(true);
    }
  });

  it('excludes API routes and Next internals so they skip the gate', () => {
    for (const path of ['/api/stripe', '/_next/static/chunk.js', '/_next/image', '/favicon.ico']) {
      expect(matcher.test(path), path).toBe(false);
    }
  });
});
