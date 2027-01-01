import { NextResponse, type NextRequest } from 'next/server';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';
import { fetchWebsiteDescription } from '@/lib/website-crawler';

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (typeof body.url !== 'string' || !body.url.trim()) {
      return NextResponse.json({ error: 'A source URL is required' }, { status: 400 });
    }

    return NextResponse.json(await fetchWebsiteDescription(body.url.trim()));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to fetch skill description';
    return NextResponse.json({ error: message }, { status: 422 });
  }
}
