# DiasporaLaunch — Ship Checklist

Built for speed. Top-to-bottom = the order to do it in. Items marked **🚦 blocking** must be done before going live. The rest can ship today and be tightened tomorrow.

---

## 0. Apply the staged patches (5 min)

These files are staged at the repo root because the writing session lost access to deep folders. Move them in:

```bash
# Newsletter (Beehiiv)
mv NewsletterForm.patch.tsx  components/NewsletterForm.tsx

# Contact form (Resend)
mkdir -p app/api/contact
mv contact-route.patch.ts    app/api/contact/route.ts
mv ContactPage.patch.tsx     app/contact/page.tsx

# Analytics (Plausible)
mv PlausibleAnalytics.patch.tsx components/PlausibleAnalytics.tsx
```

Then add one line to `app/layout.tsx`:

```tsx
import { PlausibleAnalytics } from "@/components/PlausibleAnalytics";

// inside <body>, just above <Navigation />:
<PlausibleAnalytics />
```

Optional cleanup:

```bash
rm BEEHIIV_INTEGRATION.md RESEND_INTEGRATION.md SHIP_CHECKLIST.md
# (or commit them — they're useful onboarding for collaborators)
```

---

## 1. Drop in the brand images (5 min)

Save the six Runway-generated images you already have into `public/images/` with these exact names so future swaps don't break:

```
public/images/
├── logo-mark-gold.png      # Runway logo concept
├── brand-hero.png          # Brand pattern hero
├── founder-hero.jpg        # Lifestyle: Sade persona
├── founder-shipping.jpg    # Lifestyle: e-commerce
├── community.jpg           # Coworking shot
└── product-mockup.png      # MacBook + homepage mockup
```

The site currently uses the inline `<BrandPattern />` SVG as a placeholder on the homepage and a gold "Y" initial on the About founder block — neither breaks anything if you ship without swapping, but they're the obvious first upgrades.

---

## 2. Local sanity check (5 min) **🚦 blocking**

```bash
npm install
npm run typecheck     # must pass with 0 errors
npm run lint
npm run build         # must complete cleanly
npm run dev           # open http://localhost:3000
```

While dev server is running, click through every page:

- [ ] `/` — hero loads, services grid renders, testimonials, lead magnet
- [ ] `/about` — personas show, all 4 cards have color stripes (verifies Tailwind safelist works)
- [ ] `/services` — grid + 6 detail pages reachable via clicks
- [ ] `/programs` — 3 program cards with color stripes
- [ ] `/pricing` — 3 tiers, "Most popular" badge on Standard
- [ ] `/blog` — 3 posts listed, each clickable
- [ ] `/community` — Discord CTA, channel grid
- [ ] `/contact` — form submits, success state, email arrives
- [ ] `/legal/privacy` and `/legal/terms` — render
- [ ] `/anything-broken` — 404 page styled correctly

**Test the two integrations end-to-end:**
- [ ] Newsletter form → real email → check Beehiiv dashboard → confirm UTMs are `diasporalaunch.com` / `<source>`
- [ ] Contact form → real submission → check your inbox → reply to it (should go to submitter)

---

## 3. Configure env vars for Vercel (3 min) **🚦 blocking**

Open Vercel → your project → **Settings → Environment Variables**. Add for **Production, Preview, Development**:

| Name | Value | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://diasporalaunch.com` | |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | `diasporalaunch.com` | Skip if no Plausible yet |
| `NEXT_PUBLIC_CALENDLY_URL` | your real Calendly URL | Or remove that block from the site |
| `BEEHIIV_API_KEY` | from Beehiiv → Settings → Integrations → API | Server-only |
| `RESEND_API_KEY` | your `re_…` key | Server-only |
| `RESEND_FROM` | empty for now | Fill after Resend domain verification |
| `CONTACT_EMAIL_TO` | `yosephbet@gmail.com` | Until domain verified — Resend will only deliver to this address |

---

## 4. Connect the domain (10 min) **🚦 blocking**

In Vercel: **Settings → Domains → Add → `diasporalaunch.com`** and also add `www.diasporalaunch.com` (Vercel will auto-redirect one to the other).

At your registrar (Cloudflare / Namecheap / Porkbun / etc.), add:

| Type | Name | Value |
| --- | --- | --- |
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

If you're on Cloudflare, set the proxy status to **"DNS only"** (gray cloud) for both records — Vercel handles caching and TLS, Cloudflare's proxy will fight it.

Verification takes 2–10 minutes. Vercel auto-issues a Let's Encrypt cert.

---

## 5. Verify the domain in Resend (10 min)

Without this, `RESEND_FROM` stays on `onboarding@resend.dev` and emails only reach you. Do this so the contact form works for real prospects.

1. **Resend → Domains → Add → `diasporalaunch.com`**
2. Resend shows three CNAMEs + one TXT (SPF). Paste them into your registrar:

| Type | Name | Value |
| --- | --- | --- |
| `TXT` | `send` (or `@`) | `v=spf1 include:amazonses.com ~all` |
| `CNAME` | `resend._domainkey` | (value Resend gives) |
| `CNAME` | `resend2._domainkey` | (value Resend gives) |
| `CNAME` | `resend3._domainkey` | (value Resend gives) |

3. Optional but recommended — DMARC at `_dmarc`:
   ```
   v=DMARC1; p=none; rua=mailto:postmaster@diasporalaunch.com
   ```

4. Wait until Resend's dashboard shows **Verified** (5–15 min usually).

5. In Vercel, update env:
   ```
   RESEND_FROM=DiasporaLaunch <hello@diasporalaunch.com>
   CONTACT_EMAIL_TO=hello@diasporalaunch.com
   ```

6. Redeploy. Test the contact form from a different email address — should land in `hello@diasporalaunch.com` (set that up at your registrar's email forwarding, Google Workspace, or Fastmail).

---

## 6. Plausible analytics (5 min)

1. **plausible.io → Sites → Add site → `diasporalaunch.com`**
2. The `<PlausibleAnalytics />` component is already wired. It reads `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` and no-ops if absent — already set in your env vars from step 3.
3. Visit your live site once after deploy. Plausible dashboard should show **1 visitor** within ~10s.
4. (Optional) In Plausible, set up **Goals** for: `Outbound Link: Click`, `404`, and a custom event called `Subscribe` (you can wire that with one extra line in `NewsletterForm.tsx` later).

**Alternative if you skip Plausible:** Vercel Analytics is one click in the Vercel dashboard (free tier covers a small site) and requires no code change.

---

## 7. Deploy (2 min) **🚦 blocking**

```bash
git init
git add .
git commit -m "feat: DiasporaLaunch v1 — site, Beehiiv, Resend, Plausible"
git branch -M main
git remote add origin git@github.com:<your-username>/diasporalaunch.git
git push -u origin main
```

Then in Vercel → **New Project → import repo → Deploy**. First build takes ~90s.

---

## 8. Smoke tests on the live URL (10 min)

- [ ] `https://diasporalaunch.com` loads, no console errors (open DevTools → Console)
- [ ] Mobile view (DevTools → device toggle) — nav menu opens/closes, hero readable, no horizontal scroll
- [ ] `/sitemap.xml` returns valid XML with all routes
- [ ] `/robots.txt` returns valid plain text
- [ ] Newsletter form submission → real subscriber in Beehiiv
- [ ] Contact form submission → real email lands in your inbox (from `hello@diasporalaunch.com`)
- [ ] Plausible registers the visit
- [ ] Run `https://pagespeed.web.dev/?url=https%3A%2F%2Fdiasporalaunch.com` — aim for **Performance ≥ 85, SEO = 100, Best Practices ≥ 90, Accessibility ≥ 95**. Likely you'll hit these without any changes.
- [ ] Paste the URL into [Open Graph Debugger](https://www.opengraph.xyz/) — verify title, description, OG image (will use Next's default until you add a custom `opengraph-image.png` to `app/`)

---

## 9. Code-level checks I caught during the build

These are issues I'm aware of from writing the code — none are blocking, but worth knowing:

1. **Dynamic Tailwind classes** (`bg-${color}`) in `PersonaCard.tsx` and `app/programs/page.tsx` — already mitigated by the `safelist` block in `tailwind.config.ts`. If you add new colors later, add them to the safelist too.
2. **`reply_to` field in Resend route** — newer Resend API versions use `replyTo` (camelCase). The route currently uses `reply_to` (snake_case), which is the documented v1 field. If Resend's API ever rejects this, swap it.
3. **Beehiiv `reactivate_existing: true`** — means re-subscribing won't error. If you'd rather treat duplicates as errors, flip to `false`.
4. **Legal pages (Privacy / Terms)** are working drafts. Have a lawyer (or even a Termly/Iubenda template) replace them before you start collecting payments.
5. **Calendly link** in `lib/site-config.ts` is a placeholder (`/diasporalaunch/intro`). Update to your real handle before launch or remove the booking cards on `/contact`.

---

## 10. SEO + brand polish (do within first 24h after launch)

- [ ] **Custom OG image** — drop a 1200×630 PNG at `app/opengraph-image.png` (Next.js auto-serves it). You already have a brand pattern from Runway that would work.
- [ ] **`app/twitter-image.png`** — same dimensions, separate file (Twitter compresses harder).
- [ ] **Google Search Console** — add `diasporalaunch.com`, verify via DNS TXT, submit `/sitemap.xml`.
- [ ] **Bing Webmaster Tools** — same drill. Don't skip Bing; it powers DuckDuckGo and ChatGPT search.
- [ ] **Google Business Profile** — list "DiasporaLaunch" as a business, attach the website. Local-SEO points.
- [ ] **Schema.org** — `app/layout.tsx` could add an `Organization` JSON-LD `<script>` for richer search results. Easy add-on.
- [ ] **Beehiiv custom domain** — point `news.diasporalaunch.com` (or `letter.diasporalaunch.com`) at your Beehiiv publication so the URL on share cards reads like your brand, not `yosephdev.beehiiv.com`. Beehiiv → Settings → Custom Domain.

---

## 11. After launch: instrument distribution

Once Plausible is recording traffic, watch these from day 1:

| Metric | Where | Why |
| --- | --- | --- |
| Visitors | Plausible | Baseline |
| Top sources | Plausible → Sources | Tells you which channels actually work |
| Top pages | Plausible → Pages | Probably home + first blog post |
| Outbound clicks | Plausible → Outbound (auto) | Did anyone click Calendly? |
| Subscribers | Beehiiv dashboard, filter by `utm_source=diasporalaunch.com` | Tracks form ROI |
| Contact submissions | Inbox + Resend dashboard | Conversion floor |

Pick one number you'll move every week. For your first 90 days, that number is **subscribers** — everything else is a leading indicator.

---

## TL;DR — the 30-minute path to live

```
1. Move 4 patch files                                          (5 min)
2. npm install && npm run build && npm run dev (smoke test)    (5 min)
3. git push, import to Vercel, set 7 env vars                  (5 min)
4. Add A + CNAME records at registrar                          (5 min)
5. Wait for DNS, then ship 🚀                                  (10 min)
```

Resend domain verification and Plausible can happen in parallel with DNS propagation. Beehiiv's already live.

You're 30 minutes from a live URL.
