import { NextResponse } from "next/server";

// Diaspora Launch publication
// https://yosephdev.beehiiv.com
const BEEHIIV_PUBLICATION_ID =
  process.env.BEEHIIV_PUBLICATION_ID ?? "pub_d0ce5e4e-e544-4dd5-8118-6ab5cf67448f";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubscribeBody = {
  email?: string;
  source?: string; // e.g. "homepage_hero", "footer", "starter_kit"
  honeypot?: string;
};

export async function POST(req: Request) {
  // Parse body
  let body: SubscribeBody;
  try {
    body = (await req.json()) as SubscribeBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — bots fill this; humans never see it
  if (body.honeypot && body.honeypot.trim() !== "") {
    // Pretend success so bots don't probe
    return NextResponse.json({ ok: true, subscribed: true }, { status: 200 });
  }

  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email." }, { status: 400 });
  }

  const apiKey = process.env.BEEHIIV_API_KEY;
  if (!apiKey) {
    console.error("[/api/subscribe] BEEHIIV_API_KEY is not set");
    return NextResponse.json(
      { ok: false, error: "Newsletter is temporarily offline. Try again soon." },
      { status: 500 }
    );
  }

  const source = body.source?.slice(0, 64) ?? "website";

  try {
    const res = await fetch(
      `https://api.beehiiv.com/v2/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          reactivate_existing: true,
          send_welcome_email: true,
          utm_source: "diasporalaunch.com",
          utm_medium: "website",
          utm_campaign: source,
          referring_site: process.env.NEXT_PUBLIC_SITE_URL ?? "https://diasporalaunch.com",
        }),
        // Beehiiv is fast; cap the request so the route doesn't hang
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error(`[/api/subscribe] Beehiiv ${res.status}: ${text}`);
      return NextResponse.json(
        { ok: false, error: "Couldn't add you right now. Try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, subscribed: true }, { status: 200 });
  } catch (err) {
    console.error("[/api/subscribe] fetch error:", err);
    return NextResponse.json(
      { ok: false, error: "Network error. Try again." },
      { status: 500 }
    );
  }
}
