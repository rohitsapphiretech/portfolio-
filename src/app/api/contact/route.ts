import { NextResponse } from 'next/server';
import { Resend } from 'resend';

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

function isValidEmail(email: string) {
  // Simple sanity check (server-side). Avoids obvious invalid values.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, email, message } = (body ?? {}) as Partial<ContactPayload>;
  const safeName = name?.trim() ?? '';
  const safeEmail = email?.trim() ?? '';
  const safeMessage = message?.trim() ?? '';

  if (!safeName || !safeEmail || !safeMessage) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  if (!isValidEmail(safeEmail)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }
  if (safeName.length < 2 || safeName.length > 80) {
    return NextResponse.json({ error: 'Invalid name' }, { status: 400 });
  }
  // Allow short messages like "Hi"
  if (safeMessage.length < 2 || safeMessage.length > 5000) {
    return NextResponse.json({ error: 'Invalid message' }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    // Provide a clear actionable error (without leaking secrets).
    const details =
      process.env.NODE_ENV !== 'production'
        ? {
            missing: ['RESEND_API_KEY'],
            hint: 'Create `.env.local` in project root and restart `npm run dev`.',
          }
        : undefined;
    return NextResponse.json(
      { error: 'Email service not configured', ...(details ?? {}) },
      { status: 500 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'rohitkumawat015@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  const resend = new Resend(resendApiKey);

  try {
    const subject = `Portfolio contact: ${safeName}`;
    const text = [
      `You received a new message from your portfolio contact form.`,
      ``,
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      ``,
      `Message:`,
      safeMessage,
      ``,
      `---`,
      `Sent via portfolio website`,
    ].join('\n');

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject,
      text,
      replyTo: safeEmail,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
  }
}
