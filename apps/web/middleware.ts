import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

/**
 * Route-group gate — Engineering Architecture §5, §7 (Sprint 1.1).
 *
 * `getToken` reads and verifies the signed session JWT straight from the
 * request cookie — no Prisma/Node APIs involved — so this stays safe to run
 * on the Edge runtime. `(booking)/*` keeps the pre-account trial-lead
 * exception from Engineering Architecture §5 and is never gated here.
 */
const PROTECTED_PATHS = ['/student', '/dashboard', '/tutor'];
const AUTH_ONLY_PATHS = ['/login', '/signup'];

function isUnderPath(pathname: string, path: string): boolean {
  return pathname === path || pathname.startsWith(`${path}/`);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PATHS.some((path) => isUnderPath(pathname, path));
  const isAuthOnlyPage = AUTH_ONLY_PATHS.some((path) => isUnderPath(pathname, path));

  if (!isProtected && !isAuthOnlyPage) {
    return NextResponse.next();
  }

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (isProtected && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthOnlyPage && token) {
    return NextResponse.redirect(new URL('/student', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
