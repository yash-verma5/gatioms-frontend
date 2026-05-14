import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // We use a simple cookie presence check as an optimistic UI gatekeeper.
  // The actual source of truth for auth & RBAC remains the backend APIs.
  const hasSession = request.cookies.has('JSESSIONID') || request.cookies.has('SESSION'); // Check common Spring session cookies
  
  // If attempting to access a dashboard route without a session, redirect to login
  if (!hasSession && !request.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // If attempting to access login with an active session, redirect to dashboard
  if (hasSession && request.nextUrl.pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
