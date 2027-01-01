import { NextResponse, type NextRequest } from 'next/server';
import {
  deleteExperience,
  updateExperience,
  type ExperienceInput,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ id: string }> };

function validExperience(body: unknown): body is ExperienceInput {
  if (typeof body !== 'object' || body === null) return false;
  return 'company' in body &&
    typeof body.company === 'string' &&
    'position' in body &&
    typeof body.position === 'string' &&
    'location' in body &&
    typeof body.location === 'string' &&
    'startDate' in body &&
    typeof body.startDate === 'string' &&
    'endDate' in body &&
    (typeof body.endDate === 'string' || body.endDate === null) &&
    'current' in body &&
    typeof body.current === 'boolean' &&
    'description' in body &&
    typeof body.description === 'string' &&
    'responsibilities' in body &&
    Array.isArray(body.responsibilities) &&
    body.responsibilities.every((item) => typeof item === 'string') &&
    'technologies' in body &&
    Array.isArray(body.technologies) &&
    body.technologies.every((item) => typeof item === 'string');
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (!validExperience(body)) {
      return NextResponse.json({ error: 'Invalid experience data' }, { status: 400 });
    }

    const experience = await updateExperience((await params).id, {
      ...body,
      endDate: body.current ? null : body.endDate || null,
      responsibilities: body.responsibilities,
      technologies: body.technologies,
    });
    if (!experience) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    return NextResponse.json(experience);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const deleted = await deleteExperience((await params).id);
    if (!deleted) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 });
  }
}
