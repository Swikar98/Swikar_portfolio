import { NextResponse, type NextRequest } from 'next/server';
import { createSocialMediaLink, getSocialMediaLinks } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET() {
  try {
    return NextResponse.json({ links: await getSocialMediaLinks() });
  } catch (error) {
    console.error('Failed to fetch social links:', error);
    return NextResponse.json({ error: 'Failed to fetch social links' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const { name, url } = await request.json();
    if (typeof name !== 'string' || typeof url !== 'string' || !name.trim() || !url.trim()) {
      return NextResponse.json({ error: 'Name and URL are required' }, { status: 400 });
    }

    const link = await createSocialMediaLink({ name: name.trim(), url: url.trim() });
    return NextResponse.json(link, { status: 201 });
  } catch (error) {
    console.error('Failed to create social link:', error);
    return NextResponse.json({ error: 'Failed to create social link' }, { status: 500 });
  }
}
