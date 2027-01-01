import { NextResponse, type NextRequest } from 'next/server';
import { deleteSkill, updateSkill, type SkillInput } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ id: string }> };

function validSkill(body: unknown): body is SkillInput {
  if (typeof body !== 'object' || body === null) return false;
  return 'name' in body &&
  typeof body.name === 'string' &&
    body.name.trim().length > 0 &&
  'category' in body &&
    typeof body.category === 'string' &&
  'level' in body &&
  typeof body.level === 'number' &&
  Number.isInteger(body.level) &&
  body.level >= 0 &&
  body.level <= 100 &&
  'icon' in body &&
    typeof body.icon === 'string' &&
  'details' in body &&
    typeof body.details === 'string' &&
  'url' in body &&
    typeof body.url === 'string';
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const id = (await params).id;
  try {
    const body = await request.json();
    if (!validSkill(body)) {
      return NextResponse.json({ error: 'Invalid skill data' }, { status: 400 });
    }

    const skill = await updateSkill(id, {
      name: body.name.trim(),
      category: body.category.trim(),
      level: Number(body.level),
      icon: body.icon,
      details: body.details.trim(),
      url: body.url.trim(),
    });
    if (!skill) return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    return NextResponse.json(skill);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update skill' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const id = (await params).id;
  try {
    const deleted = await deleteSkill(id);
    if (!deleted) return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 });
  }
}
