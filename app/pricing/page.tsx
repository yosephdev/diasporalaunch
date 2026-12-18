import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { LinkButton } from "@/components/Button";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Pricing",
  alternates: { canonical: "/pricing" },
  description:
    "Transparent pricing for websites, e-commerce, AI setup, coaching, and the Launch Accelerator. USD and GBP.",
};

const tiers = [
  {
    name: "Lite",
    desc: "For founders just starting, with a clear ask.",
    items: [
      "Website Build — $750",
      "AI Stack Setup — $650",
      "Coaching — $190 / month",
    ],
  },
  {
    name: "Standard",
    desc: "Most popular. The fully-built version of every service.",
    items: [
      "Website Build — $1,500",
      "E-commerce Setup — $2,200",
      "AI Stack Setup — $1,200",
      "Coaching — $390 / month",
      "Launch Accelerator — $890",
    ],
    featured: true,
  },
  {
    name: "Premium",
    desc: "For founders ready to invest in serious infrastructure.",
    items: [
      "Website Build — $3,500",
      "E-commerce Setup — $4,500",
      "AI Stack Setup — $2,800",
      "Coaching — $890 / month",
      "Accelerator + 1:1 — $2,400",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="max-w-4xl">
          <span className="eyebrow">Pricing</span>
          <h1 className="display text-hero mt-4">Transparent. Tiered. No hidden fees.</h1>
          <p className="mt-6 text-xl text-launch-black/75 max-w-3xl">
            We price the outcome, not the hours. USD and GBP shown upfront. Payment plans available
            for most engagements. Founding-member discount through Q3.
          </p>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid lg:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={
                t.featured
                  ? "card-dark border-diaspora-gold relative"
                  : "card relative"
              }
            >
              {t.featured && (
                <div className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-diaspora-gold px-3 py-1 text-xs font-bold text-launch-black">
                  Most popular
                </div>
              )}
              <h2 className="display text-h2">{t.name}</h2>
              <p className={t.featured ? "text-horizon-cream/75 mt-2" : "text-launch-black/70 mt-2"}>
                {t.desc}
              </p>
              <ul className="mt-6 space-y-3">
                {t.items.map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className={`mt-0.5 ${t.featured ? "text-diaspora-gold" : "text-continental-green"}`}
                    />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <LinkButton
                  href="/contact"
                  variant={t.featured ? "gold" : "primary"}
                  className="w-full"
                >
                  Talk to us
                </LinkButton>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 bg-horizon-cream">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Pricing questions, answered." />
          <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-4xl">
            {[
              {
                q: "Do you offer payment plans?",
                a: "Yes. We split larger services into 2 or 3 monthly payments via Stripe.",
              },
              {
                q: "Why two currencies?",
                a: "We work with founders across the UK, EU, US, Canada, and Australia. We don't make you do math."
              },
              {
                q: "Is there a discount for early customers?",
                a: "Yes — our first ten clients get founding-member pricing (30–40% off) in exchange for an honest case study.",
              },
              {
                q: "Refunds?",
                a: "Courses and cohort programs include a 7-day refund window. Services follow the contract.",
              },
            ].map((f) => (
              <div key={f.q} className="card">
                <h3 className="display text-h3">{f.q}</h3>
                <p className="mt-2 text-launch-black/75">{f.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
