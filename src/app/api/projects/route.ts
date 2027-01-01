import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  createProject,
  getProjects,
  type Project,
  type ProjectRecord,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

function createSlug(title: string) {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');

    const projects = await getProjects(
      featured === 'true' ? true : featured === 'false' ? false : undefined
    );

    return NextResponse.json({
      projects: projects.map(projectResponse),
      total: projects.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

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
      slug: createSlug(body.title),
      title: body.title,
      description: body.description,
      image: body.image || undefined,
      technologies: body.technologies,
      category: body.category,
      featured: Boolean(body.featured),
      live_url: body.liveUrl || undefined,
      github_url: body.githubUrl || undefined,
    };
    if (!project.slug) {
      return NextResponse.json({ error: 'Title cannot form a slug' }, { status: 400 });
    }

    const result = await createProject(project);
    if (!result) {
      return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
    }
    return NextResponse.json(projectResponse(result), { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
