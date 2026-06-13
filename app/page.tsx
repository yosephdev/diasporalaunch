import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { ServiceCard } from "@/components/ServiceCard";
import { ValueCard } from "@/components/ValueCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BlogCard } from "@/components/BlogCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { services } from "@/lib/services";
import { values } from "@/lib/values";
import { posts } from "@/lib/posts";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden brand-grain">
        <Container className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-12 py-20 lg:py-28 items-center">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} className="text-diaspora-gold" /> Built by one of us. Done with you.
            </span>
            <h1 className="display text-hero mt-5">
              Build your business <span className="text-diaspora-gold">between two worlds.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-launch-black/75">
              DiasporaLaunch is the build-with-you platform helping African diaspora entrepreneurs ship websites, master AI, and grow online — without the gurus, gatekeepers, or guesswork.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/contact" variant="primary">
                Book a free strategy call <ArrowRight size={16} />
              </LinkButton>
              <LinkButton href="/services" variant="outline">
                See how it works
              </LinkButton>
            </div>
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              {["Diaspora-built methodology", "Done-with-you delivery", "Two-market strategy"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-launch-black/75">
                  <CheckCircle2 size={16} className="text-continental-green" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[5/4] w-full">
            <div className="absolute inset-0 rounded-brand overflow-hidden border border-launch-black/10 shadow-[0_30px_80px_-30px_rgba(14,14,16,0.35)]">
              <Image
                src="/images/brand-hero.png"
                alt="DiasporaLaunch brand artwork"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* SOCIAL PROOF */}
      <section className="border-y border-mist bg-white/40">
        <Container className="py-8 flex flex-wrap items-center justify-between gap-6">
          <span className="eyebrow">As featured in / partners</span>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-launch-black/40 display font-bold text-lg">
            <span>BBC Africa</span>
            <span>Techpoint</span>
            <span>Quartz Africa</span>
            <span>SideHustle Pro</span>
            <span>Black Tech Pipeline</span>
          </div>
        </Container>
      </section>

      {/* PROBLEM */}
      <section className="py-24">
        <Container className="grid lg:grid-cols-2 gap-12 items-start">
          <SectionHeading
            eyebrow="The Reality"
            title="You've got the idea. You're missing the build."
            intro="Most diaspora founders we meet have three things in common — a real business idea grounded in lived experience, a day job that pays the bills, and a growing frustration with generic 'start a business' content that doesn't fit their life."
          />
          <div className="grid gap-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-brand border border-launch-black/10 shadow-[0_24px_70px_-36px_rgba(14,14,16,0.45)]">
              <Image
                src="/images/founder-shipping.jpg"
                alt="Founder preparing an online business launch"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            {[
              "Courses that don't match your reality.",
              "Freelancers who ghost you mid-project.",
              "Tools that fight you instead of helping.",
              "Advice from people who never lived in two countries.",
            ].map((p) => (
              <div key={p} className="card flex items-start gap-3">
                <div className="mt-1 grid place-items-center h-6 w-6 rounded-full bg-sankofa-red/15 text-sankofa-red">
                  ✕
                </div>
                <p className="text-launch-black/85">{p}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SOLUTION (3 pillars) */}
      <section className="py-20 bg-launch-black text-horizon-cream rounded-t-[40px]">
        <Container>
          <SectionHeading
            eyebrow="What we actually do"
            title={<span className="text-horizon-cream">Build with you. Ship with you. Grow with you.</span>}
            intro={
              <span className="text-horizon-cream/75">
                Three pillars. One outcome: a business that works in the real world — yours.
              </span>
            }
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                t: "Build with you",
                d: "We ship your website, store, or landing page in days. You watch, you learn, you own everything.",
              },
              {
                step: "02",
                t: "Set up your AI + marketing stack",
                d: "From content automation to email funnels to SEO — installed right, ready to scale.",
              },
              {
                step: "03",
                t: "Coach you through it",
                d: "Founder calls, async support, and a community of diaspora builders who get the context.",
              },
            ].map((p) => (
              <div key={p.step} className="rounded-brand border border-horizon-cream/10 p-6">
                <div className="display text-diaspora-gold text-h3">{p.step}</div>
                <h3 className="display text-h3 mt-3 text-horizon-cream">{p.t}</h3>
                <p className="mt-3 text-horizon-cream/70">{p.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Services"
              title="Pick a build. We start this week."
              intro="Six productized offerings, transparent pricing, and a delivery system you can actually count on."
            />
            <LinkButton href="/services" variant="outline">
              All services
            </LinkButton>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <section className="py-24 bg-horizon-cream">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title="Core values, kept honest by receipts."
          />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <ValueCard key={v.title} {...v} />
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Founders we've built with"
            title="Receipts, not hype."
            intro="Real diaspora founders, real revenue, real builds. Names changed where requested."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="Yoseph rebuilt my Shopify in eight days and showed me how to maintain it. My first month after launch I did £6,400 — best month I've ever had."
              name="Adaeze N."
              role="Founder, Afro hair-care brand · Manchester"
              metric="£6.4k"
            />
            <TestimonialCard
              quote="The AI stack alone saved me twelve hours a week. The community is the part I didn't know I needed."
              name="Kofi M."
              role="Indie SaaS founder · Toronto"
              metric="12 hrs/wk"
            />
            <TestimonialCard
              quote="I came in with an audience and no infrastructure. I left with a real funnel, a product, and a roadmap I trust."
              name="Lola B."
              role="Creator + Cookbook Author · Atlanta"
              metric="$3.2k MRR"
            />
          </div>
        </Container>
      </section>

      {/* LEAD MAGNET */}
      <section id="starter-kit" className="py-24 bg-launch-black text-horizon-cream">
        <Container className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div>
            <span className="eyebrow text-diaspora-gold">Free download</span>
            <h2 className="display text-h1 mt-3">The Diaspora Founder Starter Kit</h2>
            <p className="mt-4 text-horizon-cream/75 max-w-xl">
              The 30-page Notion + PDF kit we wish we had when we started. Business model canvas,
              dual-market positioning worksheet, tech stack checklist, and a 90-day plan.
            </p>
            <div className="mt-6">
              <NewsletterForm theme="dark" />
            </div>
            <p className="mt-3 text-xs text-horizon-cream/55">
              You also get The Launchpad — our weekly newsletter for diaspora founders.
            </p>
          </div>
          <div className="card-dark overflow-hidden border-horizon-cream/15 p-0">
            <div className="relative aspect-[4/3] border-b border-horizon-cream/10">
              <Image
                src="/images/product-mockup.png"
                alt="DiasporaLaunch starter kit product mockup"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="display text-diaspora-gold text-sm">What's inside</div>
              <ul className="mt-4 space-y-3 text-sm text-horizon-cream/85">
              {[
                "Business model canvas (Notion + PDF)",
                "Dual-market positioning worksheet",
                "Tech stack checklist (free + paid tools)",
                "AI prompt library — 25 starter prompts",
                "90-day launch plan template",
                "Founder finance starter sheet",
              ].map((i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-diaspora-gold shrink-0" /> {i}
                </li>
              ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* BLOG TEASER */}
      <section className="py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="From the blog"
              title="Field notes from the build."
            />
            <LinkButton href="/blog" variant="outline">All posts</LinkButton>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {posts.slice(0, 3).map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
