import { NextResponse, type NextRequest } from 'next/server';
import {
  deleteBlogPost,
  getBlogPostBySlug,
  updateBlogPost,
  type BlogPostInput,
} from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const post = await getBlogPostBySlug(slug);
    if (!post || (!post.published && !isAdminRequest(request))) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({
      ...post,
      coverImage: post.cover_image,
      createdAt: post.created_at,
      updatedAt: post.updated_at,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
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

    const post: BlogPostInput = {
      title: body.title.trim(),
      excerpt: typeof body.excerpt === 'string' ? body.excerpt : '',
      content: body.content,
      coverImage: typeof body.coverImage === 'string' ? body.coverImage : null,
      tags: body.tags,
      published: Boolean(body.published),
    };
    const updated = await updateBlogPost((await params).slug, post);
    if (!updated) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update blog post' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const deleted = await deleteBlogPost((await params).slug);
    if (!deleted) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete blog post' }, { status: 500 });
  }
}
