import { NextResponse, type NextRequest } from 'next/server';
import { deleteSocialMediaLink, updateSocialMediaLink } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

interface RouteContext {
  params: Promise<{ name: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const { name } = await params;
    const body = await request.json();
    if (
      typeof body.name !== 'string' ||
      typeof body.url !== 'string' ||
      !body.name.trim() ||
      !body.url.trim()
    ) {
      return NextResponse.json({ error: 'Name and URL are required' }, { status: 400 });
    }

    const link = await updateSocialMediaLink(name, {
      name: body.name.trim(),
      url: body.url.trim(),
    });
    if (!link) return NextResponse.json({ error: 'Social link not found' }, { status: 404 });
    return NextResponse.json(link);
  } catch (error) {
    console.error('Failed to update social link:', error);
    return NextResponse.json({ error: 'Failed to update social link' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const { name } = await params;
    const deleted = await deleteSocialMediaLink(name);
    if (!deleted) return NextResponse.json({ error: 'Social link not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to delete social link:', error);
    return NextResponse.json({ error: 'Failed to delete social link' }, { status: 500 });
  }
}
