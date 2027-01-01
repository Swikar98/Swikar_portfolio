import { NextResponse, type NextRequest } from 'next/server';
import {
  deleteEducation,
  updateEducation,
  type EducationInput,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ id: string }> };

function validEducation(body: unknown): body is EducationInput {
  if (typeof body !== 'object' || body === null) return false;
  return 'school' in body &&
    typeof body.school === 'string' &&
    'degree' in body &&
    typeof body.degree === 'string' &&
    'field' in body &&
    typeof body.field === 'string' &&
    'startDate' in body &&
    typeof body.startDate === 'string' &&
    'endDate' in body &&
    (typeof body.endDate === 'string' || body.endDate === null) &&
    'current' in body &&
    typeof body.current === 'boolean' &&
    'description' in body &&
    typeof body.description === 'string';
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (!validEducation(body)) {
      return NextResponse.json({ error: 'Invalid education data' }, { status: 400 });
    }

    const education = await updateEducation((await params).id, {
      ...body,
      endDate: body.current ? null : body.endDate || null,
    });
    if (!education) {
      return NextResponse.json({ error: 'Education record not found' }, { status: 404 });
    }
    return NextResponse.json(education);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update education' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const deleted = await deleteEducation((await params).id);
    if (!deleted) {
      return NextResponse.json({ error: 'Education record not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete education' }, { status: 500 });
  }
}
