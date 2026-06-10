export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "The Build" | "The Stack" | "The Story" | "The Strategy";
  readMinutes: number;
  date: string;
  content: string; // markdown-ish body
};

export const posts: Post[] = [
  {
    slug: "how-to-start-online-business-african-diaspora-uk-2026",
    title: "How to Start an Online Business as an African in the UK (2026 Guide)",
    excerpt:
      "A practical, no-fluff playbook for African diaspora founders launching online in the UK — covering setup, banking, tax, payments, and the first 30 days.",
    category: "The Strategy",
    readMinutes: 12,
    date: "2026-06-10",
    content: `
Starting an online business in the UK as a member of the African diaspora is one of the highest-leverage moves you can make this decade. You sit on top of two markets, a strong currency, and a global internet. What you usually lack is a clear path. Here is one.

## 1. Decide your business model in 60 minutes

Pick one of four: services, products, content/community, or software. Most diaspora founders should start with services (cash today, builds skill), then layer products and content on top. Do not start with software unless you have technical co-founders.

## 2. Register your company

Use Companies House to register a Limited Company. £12. Fifteen minutes. Pick a clean, brandable name. Avoid putting your full name in the company name unless that is the brand.

## 3. Open a business bank account

Tide, Starling, Wise Business, and Monzo Business are all good first stops. Pick one that supports multi-currency if you plan to receive USD or sell into Africa.

## 4. Set up payments

Stripe is the default. Add PayPal as a backup. If you sell into Africa, set up Flutterwave or Paystack as a parallel rail.

## 5. Ship a website in a week

Use Webflow, WordPress, or Next.js depending on your skill. Lock the homepage with a clear positioning statement, a single CTA, and a short About. Do not wait for perfect.

## 6. Pick one channel for the next 90 days

YouTube, LinkedIn, or TikTok. One. Post three times a week. Do not split focus.

## 7. Find your first ten customers manually

Email, DM, comment, attend events, ask for referrals. Do not run ads until you have ten happy customers and clear messaging.

## 8. Track three numbers

Revenue, customers, hours worked. Once a week, on a Friday afternoon. Honest numbers are the cheapest growth tool.

Now stop reading. Pick one step. Do it today.
`,
  },
  {
    slug: "best-ai-tools-solo-founders-2026",
    title: "The Best AI Tools for Solo Founders in 2026",
    excerpt:
      "The stack we install for every diaspora founder we coach — what each tool does, what it costs, and the order to add them.",
    category: "The Stack",
    readMinutes: 9,
    date: "2026-06-03",
    content: `
We have set up AI stacks for over 40 founders. The same five tools come up almost every time. Here is the playbook.

## 1. Claude or ChatGPT — your writing brain
Pick one. Pay for it. $20/mo. Use it for: first drafts, customer email replies, social posts, brainstorms.

## 2. Descript — your video factory
Record once, repurpose forever. Edit video by editing text. $24/mo.

## 3. Opus Clip — your shortform engine
Long YouTube videos become 10 TikTok clips. $19/mo.

## 4. Make or n8n — your automation glue
Connect your tools so things happen automatically. $9–$29/mo.

## 5. Linear or Notion — your operating system
One source of truth for projects, content, customers. $8–$10/mo.

Total: ~$80/month. Replaces ~$3,000/month of contractors. Install in this order. Do not skip steps.
`,
  },
  {
    slug: "diaspora-marketing-playbook",
    title: "Diaspora Marketing 101: How to Sell to Two Markets at Once",
    excerpt:
      "The mistake most diaspora founders make: trying to be a UK brand OR an African brand. The right move is being both — deliberately.",
    category: "The Strategy",
    readMinutes: 8,
    date: "2026-05-27",
    content: `
Most diaspora founders pick a side. UK customers or African customers. They feel forced to choose.

The founders winning are doing the opposite. They are deliberately building for both, with a clear hierarchy.

## The two-tier model
Tier 1 — your local market (UK, US, Canada, Australia). Higher prices, easier logistics, faster cash. This funds the business.
Tier 2 — your heritage market. Lower prices, brand affinity, long-term moat. This builds the legacy.

Do not start them at the same time. Win Tier 1 first. Use the cash to subsidize Tier 2.

## Three rules
1. One brand, two storefronts. Same identity, different pricing pages.
2. Local SEO in both languages of money — yours and English.
3. Content that codes both ways. Lagos slang on TikTok, LinkedIn polish in London. Same founder, different rooms.

The diaspora is your unfair advantage. Most marketers cannot do what you do — speak fluently to both rooms. Stop hiding it.
`,
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
