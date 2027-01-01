import { NextResponse, type NextRequest } from 'next/server';
import { getPortfolioProfile } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const profile = await getPortfolioProfile();
    const requiredSettings = [
      'GMAIL_USER',
      'GMAIL_CLIENT_ID',
      'GMAIL_CLIENT_SECRET',
      'GMAIL_REFRESH_TOKEN',
    ] as const;
    const missingSettings = requiredSettings.filter((key) => !process.env[key]);

    return NextResponse.json({
      configured: missingSettings.length === 0,
      missingSettings,
      sender: process.env.GMAIL_USER || null,
      recipient: profile.email,
    });
  } catch (error) {
    console.error('Failed to load email notification settings:', error);
    return NextResponse.json(
      { error: 'Failed to load email notification settings' },
      { status: 500 }
    );
  }
}
