import { NextResponse } from 'next/server';
import { getProjects } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured');

    let projects;
    if (featured === 'true') {
      projects = await getProjects(true);
    } else if (featured === 'false') {
      projects = await getProjects(false);
    } else {
      projects = await getProjects();
    }

    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
