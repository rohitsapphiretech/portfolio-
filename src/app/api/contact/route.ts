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

function escapeHtml(input: string) {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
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
    const subject = `New portfolio message from ${safeName}`;
    const text = [
      `New message from your portfolio contact form`,
      ``,
      `Name: ${safeName}`,
      `Email: ${safeEmail}`,
      ``,
      `Message:`,
      safeMessage,
      ``,
      `Sent via portfolio website`,
    ].join('\n');

    const safeNameHtml = escapeHtml(safeName);
    const safeEmailHtml = escapeHtml(safeEmail);
    const safeMessageHtml = escapeHtml(safeMessage).replaceAll('\n', '<br/>');

    const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f6f7fb;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#0f172a;">
    <div style="max-width:640px;margin:0 auto;padding:24px;">
      <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
        <div style="padding:18px 20px;background:linear-gradient(90deg,#2563eb,#7c3aed,#db2777);color:#fff;">
          <div style="font-size:14px;opacity:.95;">Portfolio Contact</div>
          <div style="font-size:20px;font-weight:700;line-height:1.2;margin-top:6px;">New message received</div>
        </div>

        <div style="padding:20px;">
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <div style="flex:1;min-width:240px;padding:12px 14px;border:1px solid #e5e7eb;border-radius:12px;background:#fafafa;">
              <div style="font-size:12px;color:#475569;">Name</div>
              <div style="font-size:14px;font-weight:600;margin-top:4px;">${safeNameHtml}</div>
            </div>
            <div style="flex:1;min-width:240px;padding:12px 14px;border:1px solid #e5e7eb;border-radius:12px;background:#fafafa;">
              <div style="font-size:12px;color:#475569;">Email</div>
              <div style="font-size:14px;font-weight:600;margin-top:4px;">
                <a href="mailto:${safeEmailHtml}" style="color:#2563eb;text-decoration:none;">${safeEmailHtml}</a>
              </div>
            </div>
          </div>

          <div style="margin-top:14px;padding:14px;border:1px solid #e5e7eb;border-radius:12px;background:#ffffff;">
            <div style="font-size:12px;color:#475569;margin-bottom:8px;">Message</div>
            <div style="font-size:14px;line-height:1.6;white-space:normal;">${safeMessageHtml}</div>
          </div>

          <div style="margin-top:18px;font-size:12px;color:#64748b;">
            Reply directly to this email to respond to <strong>${safeNameHtml}</strong>.
          </div>
        </div>
      </div>

      <div style="text-align:center;margin-top:14px;font-size:12px;color:#94a3b8;">
        Sent via your portfolio website
      </div>
    </div>
  </body>
</html>`;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject,
      text,
      html,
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
