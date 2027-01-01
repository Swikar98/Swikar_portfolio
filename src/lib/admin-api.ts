import { NextResponse, type NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function isAdminRequest(request: NextRequest): boolean {
  const cookieToken = request.cookies.get('adminToken')?.value;
  const authorization = request.headers.get('authorization');
  const bearerToken = authorization?.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length)
    : undefined;

  return [cookieToken, bearerToken].some(
    (token) => Boolean(token && verifyToken(token))
  );
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
}
