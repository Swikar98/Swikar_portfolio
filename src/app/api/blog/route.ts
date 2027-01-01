import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  createBlogPost,
  getAllBlogPosts,
  getBlogPosts,
  type BlogPost,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET(request: NextRequest) {
  try {
    const posts = isAdminRequest(request)
      ? await getAllBlogPosts()
      : await getBlogPosts(true);
    const normalizedPosts = posts.map((post) => ({
      ...post,
      coverImage: post.coverImage ?? post.cover_image ?? null,
      createdAt: post.createdAt ?? post.created_at,
      updatedAt: post.updatedAt ?? post.updated_at,
    }));
    return NextResponse.json({ posts: normalizedPosts, total: normalizedPosts.length });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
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
      typeof body.content !== 'string' ||
      !Array.isArray(body.tags) ||
      !body.tags.every((tag: unknown) => typeof tag === 'string')
    ) {
      return NextResponse.json({ error: 'Invalid blog post data' }, { status: 400 });
    }

    const slug = body.title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!slug) return NextResponse.json({ error: 'Title cannot form a slug' }, { status: 400 });

    const post: BlogPost = {
      slug,
      title: body.title.trim(),
      excerpt: typeof body.excerpt === 'string' ? body.excerpt : '',
      content: body.content,
      cover_image: typeof body.coverImage === 'string' ? body.coverImage : undefined,
      tags: body.tags,
      published: Boolean(body.published),
    };
    const created = await createBlogPost(post);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create blog post' }, { status: 500 });
  }
}
