# DiasporaLaunch

> Build your business between two worlds.

The official website for **DiasporaLaunch** — a build-with-you platform helping African diaspora entrepreneurs ship websites, master AI, and grow online.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **lucide-react**. Ready to deploy on Vercel.

---

## Quick start

```bash
# 1. install
npm install

# 2. (optional) copy env
cp .env.example .env.local

# 3. dev
npm run dev
# → http://localhost:3000
```

## Scripts

| Command            | What it does                          |
| ------------------ | ------------------------------------- |
| `npm run dev`      | Start the dev server                  |
| `npm run build`    | Production build                      |
| `npm run start`    | Run the production build              |
| `npm run lint`     | ESLint                                |
| `npm run typecheck`| `tsc --noEmit`                        |

## Project structure

```
diasporalaunch/
├── app/                # Next.js App Router pages
│   ├── (home) page.tsx
│   ├── about/
│   ├── services/  + [slug]/
│   ├── programs/
│   ├── pricing/
│   ├── blog/      + [slug]/
│   ├── community/
│   ├── contact/
│   ├── legal/{privacy,terms}/
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
├── components/         # Reusable UI
├── lib/                # Data (services, posts, personas, values, config)
├── public/             # Static assets (favicon, brand images)
└── tailwind.config.ts  # Brand tokens
```

## Brand system

Brand tokens live in `tailwind.config.ts`:

| Token              | Hex      | Usage                    |
| ------------------ | -------- | ------------------------ |
| `launch-black`     | #0E0E10  | Text, dark backgrounds   |
| `diaspora-gold`    | #F4B400  | Primary accent, CTA      |
| `horizon-cream`    | #FAF6EF  | Page background          |
| `sankofa-red`      | #D7263D  | Alerts, secondary CTAs   |
| `continental-green`| #1E7F5C  | Success, growth signals  |
| `sky-indigo`       | #4361EE  | Links, info              |
| `mist`             | #E8E5DE  | Borders                  |
| `stone-gray`       | #7A7A7A  | Secondary text           |
| `slate-dark`       | #2A2A2E  | Card backgrounds         |

Fonts (Google Fonts via `next/font`): **Inter Tight** (display), **Inter** (body), **Fraunces** (editorial accent), **JetBrains Mono** (code).

## Adding content

- **Services** → `lib/services.ts`
- **Blog posts** → `lib/posts.ts` (lightweight markdown-ish; swap for MDX when ready)
- **Personas** → `lib/personas.ts`
- **Values** → `lib/values.ts`
- **Nav + footer + social** → `lib/site-config.ts`

## Wiring real integrations

The site ships with placeholders. Hook them up when ready:

| Integration       | Where                                      |
| ----------------- | ------------------------------------------ |
| Newsletter        | `components/NewsletterForm.tsx` — point at Beehiiv / ConvertKit / Resend |
| Contact form      | `app/contact/page.tsx` — Formspree, Resend, or your own API route |
| Calendly          | `lib/site-config.ts` → `site.calendly`     |
| Analytics         | Drop Plausible / GA4 / PostHog into `app/layout.tsx` |
| Brand photography | Replace `BrandPattern` and persona avatars in About / Founder section |

## Adding the Runway-generated brand images

Drop the six images into `public/images/`:

```
public/images/
├── brand-hero.png       # Runway brand pattern hero
├── founder-hero.jpg     # Hero lifestyle (Sade persona)
├── founder-shipping.jpg # E-commerce lifestyle
├── community.jpg        # Coworking shot
├── product-mockup.png   # MacBook + homepage mockup
└── logo-mark-gold.svg   # Optional: replace inline SVG
```

Then swap the placeholder `<BrandPattern />` in `app/page.tsx` and the founder block in `app/about/page.tsx` for `<Image />` references.

## Deploy

**Vercel (recommended):**

```bash
git push          # to your repo
# Then: vercel.com → New Project → import the repo
```

Add the same env vars from `.env.example` in the Vercel project settings.

## Git: first commit

```bash
git init
git add .
git commit -m "feat: initial DiasporaLaunch site"
git branch -M main
git remote add origin git@github.com:<yoephdev>/diasporalaunch.git
git push -u origin main
```

## License

© Yoseph / DiasporaLaunch. All rights reserved.
