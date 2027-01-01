import { randomUUID } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import {
  createExperience,
  getAdminExperiences,
  type ExperienceInput,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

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

export async function GET() {
  try {
    return NextResponse.json(await getAdminExperiences());
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch experience' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (!validExperience(body)) {
      return NextResponse.json({ error: 'Invalid experience data' }, { status: 400 });
    }

    const experience = await createExperience(randomUUID(), {
      ...body,
      endDate: body.current ? null : body.endDate || null,
      responsibilities: body.responsibilities,
      technologies: body.technologies,
    });
    return NextResponse.json(experience, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 });
  }
}
