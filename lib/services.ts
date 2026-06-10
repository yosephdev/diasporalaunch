export type Service = {
  slug: string;
  title: string;
  icon: string; // lucide icon name
  tagline: string;
  description: string;
  bestFor: string;
  priceUSD: string;
  priceGBP: string;
  deliverables: string[];
  process: { step: string; detail: string }[];
};

export const services: Service[] = [
  {
    slug: "website-build",
    title: "Done-With-You Website Build",
    icon: "Hammer",
    tagline: "Professional, fast, SEO-ready websites built in 7–14 days.",
    description:
      "We sit with you and ship a modern site you actually own. Next.js, Webflow, or WordPress — your call. Copy, on-page SEO, mobile optimization, and a 30-day support window included.",
    bestFor: "Service businesses, consultants, creators, freelancers",
    priceUSD: "From $1,200",
    priceGBP: "From £950",
    deliverables: [
      "Modern, mobile-first website",
      "Copywriting for every page",
      "On-page SEO + schema markup",
      "Analytics + Search Console setup",
      "Loom walkthroughs of every section",
      "30-day post-launch support",
    ],
    process: [
      { step: "Strategy", detail: "60-min discovery, sitemap, voice + audience lock" },
      { step: "Design", detail: "Brand-fitted layouts, build live in Figma or directly in code" },
      { step: "Build", detail: "Ship in 7–14 days; you watch and learn the stack" },
      { step: "Launch", detail: "Domain, hosting, analytics, handoff + training" },
    ],
  },
  {
    slug: "ecommerce-setup",
    title: "E-commerce Setup (Shopify / WooCommerce)",
    icon: "ShoppingBag",
    tagline: "End-to-end online store launch — products, payments, tax, automation.",
    description:
      "We get your store from zero to first sale. Multi-currency, UK/EU/US/AU compliant, abandoned cart automation, and Google/Meta pixel installs.",
    bestFor: "Product-based businesses, creators with merch",
    priceUSD: "From $1,800",
    priceGBP: "From £1,450",
    deliverables: [
      "Storefront design + theme customization",
      "Product setup (up to 25 SKUs)",
      "Payments, shipping, tax compliance",
      "Email automations (welcome + abandoned cart)",
      "Google / Meta pixel + GA4",
      "Loom walkthroughs + 30-day support",
    ],
    process: [
      { step: "Strategy", detail: "Pricing, currencies, fulfillment, target customer" },
      { step: "Build", detail: "Theme, products, payments, automations" },
      { step: "QA", detail: "Test orders, mobile checkout, tax rules" },
      { step: "Launch", detail: "Go live + first ads, then handoff" },
    ],
  },
  {
    slug: "seo-marketing-sprint",
    title: "SEO & Digital Marketing Sprint",
    icon: "TrendingUp",
    tagline: "Six-week intensive to fix what's leaking and grow what's working.",
    description:
      "Keyword research, content plan, on-page + technical SEO audit, link strategy, paid ad foundation, analytics. You leave with a 90-day execution roadmap.",
    bestFor: "Existing businesses ready to grow traffic and leads",
    priceUSD: "From $1,500",
    priceGBP: "From £1,200",
    deliverables: [
      "Full SEO + content audit",
      "Keyword + content roadmap (90 days)",
      "Technical SEO fixes",
      "Google + Meta ads foundation",
      "Conversion + analytics setup",
      "Weekly sync calls (6 weeks)",
    ],
    process: [
      { step: "Audit", detail: "Site, content, competitors, conversion funnel" },
      { step: "Plan", detail: "Roadmap, keywords, content calendar, ad strategy" },
      { step: "Ship", detail: "Implement fixes, launch first campaigns" },
      { step: "Handoff", detail: "Dashboards + playbook for the next 90 days" },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation Setup",
    icon: "Cpu",
    tagline: "An AI stack tailored to your business — content, support, ops.",
    description:
      "We design and install an AI stack that handles content workflows, customer support, email automation, lead capture, and admin — with hands-on training.",
    bestFor: "Solo founders and small teams drowning in admin",
    priceUSD: "From $950",
    priceGBP: "From £750",
    deliverables: [
      "AI workflow audit",
      "Custom prompt library",
      "Automation builds (Make / Zapier / n8n)",
      "AI-assisted content engine",
      "Training session + recordings",
      "30-day Slack support",
    ],
    process: [
      { step: "Audit", detail: "Find the 20% of tasks eating 80% of your week" },
      { step: "Design", detail: "Map the workflows worth automating" },
      { step: "Build", detail: "Install, test, document" },
      { step: "Train", detail: "You and your team learn to maintain it" },
    ],
  },
  {
    slug: "founder-coaching",
    title: "1:1 Founder Coaching",
    icon: "Compass",
    tagline: "A thinking partner for founders past the basics.",
    description:
      "Monthly retainer with two 60-minute strategy calls, async support, and a quarterly deep-dive. For founders who need structure, not motivation.",
    bestFor: "Founders with $1k–$50k MRR",
    priceUSD: "$390 / month",
    priceGBP: "£310 / month",
    deliverables: [
      "Two 60-min strategy calls / month",
      "Async support (Slack or Voxer)",
      "Quarterly business review",
      "Resource library access",
      "Network introductions",
    ],
    process: [
      { step: "Onboard", detail: "Goals, metrics, current state" },
      { step: "Plan", detail: "90-day plan with weekly milestones" },
      { step: "Execute", detail: "Calls + async + course-corrections" },
      { step: "Review", detail: "Quarterly business review + replan" },
    ],
  },
  {
    slug: "launch-accelerator",
    title: "Launch Accelerator (8-week cohort)",
    icon: "Rocket",
    tagline: "Ship your business in 8 weeks with 10–15 other diaspora founders.",
    description:
      "Cohort-based program covering idea validation, MVP build, marketing foundations, AI tooling, pricing, and your first 10 customers — with peer accountability.",
    bestFor: "Founders at idea-to-MVP stage",
    priceUSD: "$890 per founder",
    priceGBP: "£720 per founder",
    deliverables: [
      "Weekly live sessions (90 mins)",
      "Cohort Discord + peer pods",
      "Templates, frameworks, playbooks",
      "Demo day to the community",
      "12 months of alumni access",
    ],
    process: [
      { step: "Weeks 1–2", detail: "Validate idea + lock target customer" },
      { step: "Weeks 3–4", detail: "Ship MVP (site, store, or service)" },
      { step: "Weeks 5–6", detail: "Marketing foundations + first 10 customers" },
      { step: "Weeks 7–8", detail: "AI tooling, pricing, demo day" },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
