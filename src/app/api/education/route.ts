import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import {
  createEducation,
  getAdminEducation,
  type EducationInput,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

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

export async function GET() {
  try {
    return NextResponse.json(await getAdminEducation());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch education' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (!validEducation(body)) {
      return NextResponse.json({ error: 'Invalid education data' }, { status: 400 });
    }

    const education = await createEducation(randomUUID(), {
      ...body,
      endDate: body.current ? null : body.endDate || null,
    });
    return NextResponse.json(education, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create education' }, { status: 500 });
  }
}
