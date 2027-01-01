import { NextResponse, type NextRequest } from 'next/server';
import { markContactMessageRead } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ error: 'Invalid message ID' }, { status: 400 });
  }

  try {
    const updated = await markContactMessageRead(id);
    if (!updated) return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to mark message as read' }, { status: 500 });
  }
}
