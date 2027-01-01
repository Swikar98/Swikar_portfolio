import { NextResponse, type NextRequest } from 'next/server';
import { deleteContactMessage } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return NextResponse.json({ error: 'Invalid message ID' }, { status: 400 });
  }

  try {
    const deleted = await deleteContactMessage(id);
    if (!deleted) return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete message' }, { status: 500 });
  }
}
