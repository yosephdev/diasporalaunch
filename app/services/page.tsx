import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description:
    "Done-with-you websites, e-commerce, SEO, AI automation, founder coaching, and the Launch Accelerator.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="max-w-4xl">
          <span className="eyebrow">Services</span>
          <h1 className="display text-hero mt-4">Pick a build. We start this week.</h1>
          <p className="mt-6 text-xl text-launch-black/75 max-w-3xl">
            Six productized offerings, transparent pricing, and a delivery system you can count on.
            Every service ends with assets you own, training to maintain it, and a community to grow in.
          </p>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-launch-black text-horizon-cream">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title={<span className="text-horizon-cream">Our delivery system, on every project.</span>}
            intro={<span className="text-horizon-cream/75">No surprises. No vanishing freelancers. No deliverable theatre.</span>}
          />
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            {[
              { t: "Strategy", d: "Discovery call, sitemap or scope lock, audience + voice." },
              { t: "Design / Plan", d: "Wireframes or playbook. You sign off before we build." },
              { t: "Build", d: "Live in 7–14 days. You see daily progress." },
              { t: "Launch + Train", d: "Loom walkthroughs, docs, 30-day support." },
            ].map((step, i) => (
              <div key={step.t} className="rounded-brand border border-horizon-cream/10 p-6">
                <div className="display text-diaspora-gold text-h3">0{i + 1}</div>
                <h3 className="display text-h3 mt-3 text-horizon-cream">{step.t}</h3>
                <p className="mt-2 text-horizon-cream/70">{step.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
