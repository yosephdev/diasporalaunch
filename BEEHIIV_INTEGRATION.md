# Beehiiv newsletter integration — install notes

This patch wires the `<NewsletterForm />` to your **Diaspora Launch** Beehiiv publication via a Next.js API route. Nothing about your existing pages, layout, or styles changes other than swapping one component file and (optionally) tagging the `source` prop on each form instance for analytics.

---

## What's already in place

| File | Status | What it does |
| --- | --- | --- |
| `app/api/subscribe/route.ts` | **NEW — created** | Server endpoint that calls Beehiiv. Validates email, honeypot, swallows bot submissions, reactivates existing subscribers, sends the Beehiiv welcome email, and tags `utm_source=diasporalaunch.com` + `utm_campaign=<source>`. |
| `.env.example` | **UPDATED** | Documents the new `BEEHIIV_API_KEY` (and optional `BEEHIIV_PUBLICATION_ID` override). |
| `NewsletterForm.patch.tsx` | **NEW (at repo root)** | Drop-in replacement for `components/NewsletterForm.tsx` — see "Three things to do" below. |

The Beehiiv publication ID is hard-coded in the route as:

```
pub_d0ce5e4e-e544-4dd5-8118-6ab5cf67448f
```

(That's your "Diaspora Launch" publication at `https://yosephdev.beehiiv.com`.)

---

## Three things to do locally

### 1. Move the patched component into place

```bash
mv NewsletterForm.patch.tsx components/NewsletterForm.tsx
```

### 2. Add your Beehiiv API key to `.env.local`

```bash
cp .env.example .env.local
```

Get the key:
1. Beehiiv → **Settings → Integrations → API**
2. Click **"Create New API Key"** (give it a name like `diasporalaunch-website`)
3. Copy and paste into `.env.local`:

```
BEEHIIV_API_KEY=biiv_xxx_your_real_key
```

### 3. (Optional) Tag each form instance so you know where subscribers came from

Every place you render `<NewsletterForm />`, add a `source` prop. These become `utm_campaign` on the Beehiiv subscription:

```tsx
// app/page.tsx (homepage starter-kit lead magnet)
<NewsletterForm theme="dark" source="homepage_starter_kit" />

// components/Footer.tsx
<NewsletterForm theme="dark" source="footer" />

// app/community/page.tsx
<NewsletterForm theme="dark" source="community_page" />
```

If you skip this step, everything still works — subscribers default to `source=website`.

---

## Test it locally

```bash
npm install
npm run dev
```

Hit any newsletter form, submit your real email. You should see:
- Button → spinner → green "You're in" message
- A welcome email from Beehiiv in your inbox
- A new subscriber in your Beehiiv dashboard with UTM = `diasporalaunch.com`

If it fails:
- Browser console shows the API response body
- Server log (`npm run dev` terminal) shows the Beehiiv error verbatim
- Most common cause: API key not set, or set in the wrong file (must be `.env.local`, not `.env`)

---

## Deploying to Vercel

In your Vercel project: **Settings → Environment Variables** → add:

| Name | Value | Environments |
| --- | --- | --- |
| `BEEHIIV_API_KEY` | (your key) | Production, Preview, Development |
| `NEXT_PUBLIC_SITE_URL` | `https://diasporalaunch.com` | Production |

Redeploy. Done.

---

## Security notes

- The API key is **server-only** (no `NEXT_PUBLIC_` prefix). It never reaches the browser.
- Form has a honeypot field — silent-success on bot fills.
- 8-second timeout on the upstream Beehiiv call so the route never hangs.
- For production rate limiting beyond what Beehiiv provides, plug in `@upstash/ratelimit` later — not required for launch.
