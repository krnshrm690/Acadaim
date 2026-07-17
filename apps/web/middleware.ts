import { NextResponse, type NextRequest } from 'next/server';

/**
 * Route-group gate — Engineering Architecture §5, §7.
 *
 * `packages/auth` (Auth.js sessions + RBAC role claims) has not been built
 * yet (Repository Build Order Phase 5), so this middleware only encodes the
 * *shape* of the gate: it resolves which IA zone a request belongs to. Once
 * sessions exist, `(app)/*` gets a real session check + role-claim
 * comparison here, and `(booking)/*` gets the pre-account trial-lead
 * exception described in Engineering Architecture §5.
 */
export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
