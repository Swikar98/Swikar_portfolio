import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Admin routes that require authentication
const protectedRoutes = [
  '/admin/dashboard',
  '/admin/projects',
  '/admin/blog',
  '/admin/skills',
  '/admin/experience',
  '/admin/education',
  '/admin/messages',
];

// Public admin routes (no auth required)
const publicRoutes = [
  '/admin',
  '/admin/login',
  '/admin/setup',
  '/admin/forgot-password',
  '/admin/reset-password',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if it's a protected admin route
  const isProtectedRoute = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  // Check if it's a public admin route
  const isPublicRoute = publicRoutes.some(route =>
    pathname === route || pathname.startsWith(route + '/')
  );

  // Skip middleware for non-admin routes
  if (!pathname.startsWith('/admin')) {
    return NextResponse.next();
  }

  // Get token from cookies
  const token = request.cookies.get('adminToken')?.value;

  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/admin', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If accessing login page with valid token, redirect to dashboard
  if (pathname === '/admin' && token) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
