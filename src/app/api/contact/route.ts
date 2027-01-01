import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getContactMessages, getPortfolioProfile, saveContactMessage } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

interface ContactNotification {
  sent: boolean;
  warning?: string;
}

function encodeMimeHeader(value: string) {
  const safeValue = value.replace(/[\r\n]+/g, ' ');
  return `=?UTF-8?B?${Buffer.from(safeValue, 'utf8').toString('base64')}?=`;
}

async function notifyPortfolioOwner(
  message: { name: string; email: string; subject: string; message: string }
): Promise<ContactNotification> {
  const clientId = process.env.GMAIL_CLIENT_ID;
  const clientSecret = process.env.GMAIL_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    return {
      sent: false,
      warning: 'The message was saved, but email notifications are not configured.',
    };
  }

  try {
    const profile = await getPortfolioProfile();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      throw new Error('The profile email address must be valid');
    }

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }),
      signal: AbortSignal.timeout(10000),
    });
    const tokenResult = await tokenResponse.json();
    if (!tokenResponse.ok || typeof tokenResult.access_token !== 'string') {
      console.error('Gmail OAuth token request failed:', tokenResponse.status);
      return {
        sent: false,
        warning: 'The message was saved, but the Gmail notification could not be sent.',
      };
    }

    const accountResponse = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/profile', {
      headers: { Authorization: `Bearer ${tokenResult.access_token}` },
      signal: AbortSignal.timeout(10000),
    });
    const account = await accountResponse.json();
    if (!accountResponse.ok || account.emailAddress?.toLowerCase() !== profile.email.toLowerCase()) {
      console.error('Gmail OAuth account does not match the profile recipient');
      return {
        sent: false,
        warning: 'The message was saved, but Gmail is not authorized for the profile email.',
      };
    }

    const subject = message.subject.replace(/[\r\n]+/g, ' ').trim() || 'New contact form message';
    const rawMessage = [
      `From: ${encodeMimeHeader(profile.fullName)} <${profile.email}>`,
      `To: ${profile.email}`,
      `Reply-To: ${encodeMimeHeader(message.name)} <${message.email}>`,
      `Subject: ${encodeMimeHeader(`Contact form: ${subject}`)}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      Buffer.from(
        `Name: ${message.name}\nEmail: ${message.email}\nSubject: ${subject}\n\n${message.message}`,
        'utf8'
      ).toString('base64'),
    ].join('\r\n');

    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${tokenResult.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw: Buffer.from(rawMessage, 'utf8').toString('base64url') }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error('Gmail rejected the contact notification:', response.status);
      return {
        sent: false,
        warning: 'The message was saved, but the notification email could not be sent.',
      };
    }

    return { sent: true };
  } catch (error) {
    console.error('Failed to send Gmail contact notification:', error);
    return {
      sent: false,
      warning: 'The message was saved, but the notification email could not be sent.',
    };
  }
}

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) return unauthorizedResponse();

  try {
    const requestedLimit = Number(new URL(request.url).searchParams.get('limit') || 100);
    const limit = Number.isInteger(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 500)
      : 100;
    const messages = await getContactMessages(limit);
    return NextResponse.json({ messages, total: messages.length });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    const plainTextMessage = message
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li)>/gi, '\n')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .trim();
    if (!plainTextMessage) {
      return NextResponse.json({ error: 'Message cannot be empty' }, { status: 400 });
    }

    const senderName = name.trim();
    const senderEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
    }

    const subjectText = typeof subject === 'string' ? subject.trim() : '';
    const result = await saveContactMessage({
      name: senderName,
      email: senderEmail,
      subject: subjectText,
      message: plainTextMessage,
    });

    const notification = await notifyPortfolioOwner({
      name: senderName,
      email: senderEmail,
      subject: subjectText,
      message: plainTextMessage,
    });

    return NextResponse.json({
      success: true,
      data: result,
      emailSent: notification.sent,
      ...(notification.warning ? { emailWarning: notification.warning } : {}),
    });
  } catch (error) {
    console.error('Failed to save contact message:', error);
    return NextResponse.json(
      { error: 'Failed to save message' },
      { status: 500 }
    );
  }
}
