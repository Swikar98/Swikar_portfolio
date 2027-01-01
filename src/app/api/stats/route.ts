import { NextResponse, type NextRequest } from 'next/server';
import { getAdminStats } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    return NextResponse.json(await getAdminStats());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch dashboard statistics' }, { status: 500 });
  }
}
