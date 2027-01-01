import { NextResponse, type NextRequest } from 'next/server';
import {
  deleteProjectBySlug,
  updateProjectBySlug,
  type Project,
  type ProjectRecord,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

type RouteContext = { params: Promise<{ slug: string }> };

function projectResponse(project: ProjectRecord) {
  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    image: project.image,
    technologies: project.technologies,
    category: project.category,
    featured: project.featured,
    liveUrl: project.live_url,
    githubUrl: project.github_url,
    createdAt: project.created_at,
  };
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const { slug } = await params;

  try {
    const body = await request.json();
    if (
      typeof body.title !== 'string' ||
      !body.title.trim() ||
      typeof body.description !== 'string' ||
      typeof body.category !== 'string' ||
      !Array.isArray(body.technologies) ||
      !body.technologies.every((item: unknown) => typeof item === 'string')
    ) {
      return NextResponse.json({ error: 'Invalid project data' }, { status: 400 });
    }

    const project: Project = {
      slug,
      title: body.title,
      description: body.description,
      image: body.image || undefined,
      technologies: body.technologies,
      category: body.category,
      featured: Boolean(body.featured),
      live_url: body.liveUrl || undefined,
      github_url: body.githubUrl || undefined,
    };
    const result = await updateProjectBySlug(slug, project);

    if (!result) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    return NextResponse.json(projectResponse(result));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  const { slug } = await params;

  try {
    const deleted = await deleteProjectBySlug(slug);
    if (!deleted) return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
