import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/auth/session';

const PROTECTED_PREFIXES = [
  '/dashboard',
  '/clients',
  '/content-library',
  '/content-calendar',
  '/approvals',
  '/publishing-queue',
  '/analytics',
  '/team',
  '/settings',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/clients/:path*',
    '/content-library/:path*',
    '/content-calendar/:path*',
    '/approvals/:path*',
    '/publishing-queue/:path*',
    '/analytics/:path*',
    '/team/:path*',
    '/settings/:path*',
  ],
};
