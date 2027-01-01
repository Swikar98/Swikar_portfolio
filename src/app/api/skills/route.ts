import { NextResponse, type NextRequest } from 'next/server';
import { createSkill, getAdminSkills, type SkillInput } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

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

export async function GET() {
  try {
    const skills = await getAdminSkills();
    const grouped: Record<string, typeof skills> = {};
    for (const skill of skills) {
      (grouped[skill.category] ??= []).push(skill);
    }
    return NextResponse.json({ skills, grouped, total: skills.length });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    if (!validSkill(body)) {
      return NextResponse.json({ error: 'Invalid skill data' }, { status: 400 });
    }

    const skill = await createSkill({
      name: body.name.trim(),
      category: body.category.trim(),
      level: Number(body.level),
      icon: body.icon,
      details: body.details.trim(),
      url: body.url.trim(),
    });
    return NextResponse.json(skill, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 });
  }
}
