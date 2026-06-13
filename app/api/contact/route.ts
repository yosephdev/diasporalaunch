import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Defaults that work before you've verified diasporalaunch.com in Resend:
//   - FROM: onboarding@resend.dev (delivers only to your Resend account email)
//   - TO:   your inbox (set CONTACT_EMAIL_TO in env)
// After domain verification, set RESEND_FROM=hello@diasporalaunch.com (or similar).
const FROM = process.env.RESEND_FROM ?? "DiasporaLaunch <onboarding@resend.dev>";
const TO = process.env.CONTACT_EMAIL_TO ?? "hello@diasporalaunch.com";

type ContactBody = {
  name?: string;
  email?: string;
  message?: string;
  honeypot?: string;
};

function escape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlEmail({ name, email, message }: { name: string; email: string; message: string }) {
  const safeName = escape(name);
  const safeEmail = escape(email);
  const safeMsg = escape(message).replace(/\n/g, "<br/>");
  return `
  <!doctype html><html><body style="margin:0;padding:0;background:#FAF6EF;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0E0E10;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6EF;padding:24px 0;">
      <tr><td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #E8E5DE;border-radius:16px;overflow:hidden;">
          <tr><td style="background:#0E0E10;padding:20px 28px;">
            <div style="color:#F4B400;font-weight:700;letter-spacing:.18em;font-size:11px;text-transform:uppercase;">New brief · DiasporaLaunch</div>
            <div style="color:#FAF6EF;font-size:22px;font-weight:700;margin-top:6px;">Contact form submission</div>
          </td></tr>
          <tr><td style="padding:28px;">
            <p style="margin:0 0 14px 0;font-size:14px;color:#7A7A7A;text-transform:uppercase;letter-spacing:.18em;">From</p>
            <p style="margin:0 0 4px 0;font-size:18px;font-weight:600;">${safeName}</p>
            <p style="margin:0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#0E0E10;text-decoration:underline;text-decoration-color:#F4B400;">${safeEmail}</a></p>
            <hr style="border:none;border-top:1px solid #E8E5DE;margin:24px 0;" />
            <p style="margin:0 0 14px 0;font-size:14px;color:#7A7A7A;text-transform:uppercase;letter-spacing:.18em;">Message</p>
            <p style="margin:0;font-size:15px;line-height:1.6;">${safeMsg}</p>
          </td></tr>
          <tr><td style="background:#FAF6EF;padding:16px 28px;border-top:1px solid #E8E5DE;font-size:12px;color:#7A7A7A;">
            Reply directly to this email to respond — reply-to is set to ${safeEmail}.
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body></html>`;
}

export async function POST(req: Request) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — silent success on bot fills
  if (body.honeypot && body.honeypot.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim().toLowerCase();
  const message = body.message?.trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please share your name." }, { status: 400 });
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Tell us a bit more — 10 characters minimum." },
      { status: 400 }
    );
  }
  if (message.length > 5000) {
    return NextResponse.json({ ok: false, error: "Message is too long." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[/api/contact] RESEND_API_KEY is not set");
    return NextResponse.json(
      { ok: false, error: "Email is temporarily offline. Try again soon." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `New brief from ${name} — DiasporaLaunch`,
        html: htmlEmail({ name, email, message }),
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`[/api/contact] Resend ${res.status}: ${text}`);
      return NextResponse.json(
        { ok: false, error: "Couldn't send right now. Try email instead." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[/api/contact] fetch error:", err);
    return NextResponse.json(
      { ok: false, error: "Network error. Try again." },
      { status: 500 }
    );
  }
}
