import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getContactMessages, getPortfolioProfile, saveContactMessage } from '@/lib/db';
import { isAdminRequest, unauthorizedResponse } from '@/lib/admin-api';

interface ContactNotification {
  sent: boolean;
  warning?: string;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);
}

async function notifyPortfolioOwner(
  message: { name: string; email: string; subject: string; message: string }
): Promise<ContactNotification> {
  const token = process.env.MAILTRAP_API_TOKEN;
  const fromEmail = process.env.MAILTRAP_FROM_EMAIL;
  if (!token || !fromEmail) {
    return {
      sent: false,
      warning: 'The message was saved, but email notifications are not configured.',
    };
  }

  try {
    const profile = await getPortfolioProfile();
    const subject = message.subject.replace(/[\r\n]+/g, ' ').trim() || 'New contact form message';
    const escapedName = escapeHtml(message.name);
    const escapedEmail = escapeHtml(message.email);
    const escapedSubject = escapeHtml(subject);
    const escapedMessage = escapeHtml(message.message).replace(/\r?\n/g, '<br>');

    const response = await fetch('https://send.api.mailtrap.io/api/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: { email: fromEmail, name: profile.fullName },
        to: [{ email: profile.email }],
        reply_to: { email: message.email, name: message.name },
        subject: `Contact form: ${subject}`,
        text: `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`,
        html: `<h2>New contact form message</h2><p><strong>Name:</strong> ${escapedName}</p><p><strong>Email:</strong> ${escapedEmail}</p><p><strong>Subject:</strong> ${escapedSubject}</p><p>${escapedMessage}</p>`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error('Contact notification email was rejected by Mailtrap:', response.status);
      return {
        sent: false,
        warning: 'The message was saved, but the notification email could not be sent.',
      };
    }

    return { sent: true };
  } catch (error) {
    console.error('Failed to send contact notification email:', error);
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
