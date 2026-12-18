import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { LinkButton } from "@/components/Button";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Programs",
  alternates: { canonical: "/programs" },
  description: "Cohort-based programs for diaspora founders: Launch Accelerator, Creator Stack, Micro-SaaS Track.",
};

const programs = [
  {
    slug: "launch-accelerator",
    title: "Launch Accelerator",
    duration: "8 weeks",
    price: "$890",
    color: "diaspora-gold",
    intro:
      "Ship your business in 8 weeks with 10–15 diaspora founders. Validate, build, launch, and land your first 10 customers.",
    weeks: [
      "Validate idea + lock customer",
      "Ship MVP (site, store, or service)",
      "Marketing foundations + first 10 customers",
      "AI tooling, pricing, demo day",
    ],
  },
  {
    slug: "creator-stack",
    title: "Creator Stack Setup",
    duration: "4 weeks",
    price: "$590",
    color: "sankofa-red",
    intro:
      "Built for creators with audience but no infrastructure. Leave with a site, an email list, a product page, and a sales funnel.",
    weeks: [
      "Brand foundation + landing page",
      "Email list + nurture flow",
      "Digital product or service tier",
      "Launch + first revenue",
    ],
  },
  {
    slug: "micro-saas-track",
    title: "Micro-SaaS Track",
    duration: "12 weeks",
    price: "$1,490",
    color: "sky-indigo",
    intro:
      "For technical founders. Ship a real, paid micro-SaaS in 12 weeks with weekly accountability and a peer pod.",
    weeks: [
      "Problem validation + scoping",
      "MVP build + auth + billing",
      "Distribution + first 50 users",
      "Pricing, retention, growth loop",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="max-w-4xl">
          <span className="eyebrow">Programs</span>
          <h1 className="display text-hero mt-4">Cohorts, not courses.</h1>
          <p className="mt-6 text-xl text-launch-black/75">
            Small group, real builds, peer accountability. You finish with a shipped business — not a certificate.
          </p>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <div key={p.slug} className="card flex flex-col">
              <div className={`h-1.5 w-12 rounded-full bg-${p.color}`} />
              <h2 className="display text-h2 mt-4">{p.title}</h2>
              <div className="mt-2 text-sm text-stone-gray">
                {p.duration} · <span className="text-launch-black font-bold">{p.price}</span>
              </div>
              <p className="mt-4 text-launch-black/75">{p.intro}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {p.weeks.map((w, i) => (
                  <li key={w} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-1 text-continental-green shrink-0" />
                    <span>
                      <span className="text-stone-gray">Weeks {i * 2 + 1}–{i * 2 + 2}:</span> {w}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-2">
                <LinkButton href="/contact" variant="primary" className="flex-1">
                  Apply
                </LinkButton>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 bg-horizon-cream">
        <Container>
          <SectionHeading
            eyebrow="Cohort experience"
            title="The room you'll be in."
          />
          <div className="mt-10 grid md:grid-cols-4 gap-6">
            {[
              { v: "10–15", l: "founders per cohort" },
              { v: "90 min", l: "weekly live session" },
              { v: "1:1", l: "founder check-ins" },
              { v: "12 mo", l: "alumni access" },
            ].map((s) => (
              <div key={s.l} className="card text-center">
                <div className="display text-h2 text-diaspora-gold">{s.v}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-gray">{s.l}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
