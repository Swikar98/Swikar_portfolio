import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getPortfolioProfile, updatePortfolioProfile, type PortfolioProfile } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET() {
  try {
    return NextResponse.json(await getPortfolioProfile());
  } catch (error) {
    console.error('Failed to fetch portfolio profile:', error);
    return NextResponse.json({ error: 'Failed to fetch portfolio profile' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const body = await request.json();
    const fields: (keyof PortfolioProfile)[] = [
      'title',
      'fullText',
      'contactInfo',
      'fullName',
      'email',
      'phone',
      'address',
      'linkedin',
      'website',
      'cvSummary',
    ];

    if (
      !body ||
      typeof body !== 'object' ||
      fields.some((field) => typeof body[field] !== 'string') ||
      !body.fullName.trim() ||
      !body.title.trim()
    ) {
      return NextResponse.json({ error: 'Profile data is invalid' }, { status: 400 });
    }

    const profile = Object.fromEntries(
      fields.map((field) => [field, body[field].trim()])
    ) as PortfolioProfile;

    return NextResponse.json(await updatePortfolioProfile(profile));
  } catch (error) {
    console.error('Failed to update portfolio profile:', error);
    return NextResponse.json({ error: 'Failed to update portfolio profile' }, { status: 500 });
  }
}
