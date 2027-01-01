import { NextResponse, type NextRequest } from 'next/server';
import { getPortfolioProfile } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const profile = await getPortfolioProfile();
    const tokenConfigured = Boolean(process.env.MAILTRAP_API_TOKEN);
    const senderConfigured = Boolean(process.env.MAILTRAP_FROM_EMAIL);

    return NextResponse.json({
      configured: tokenConfigured && senderConfigured,
      tokenConfigured,
      senderConfigured,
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
