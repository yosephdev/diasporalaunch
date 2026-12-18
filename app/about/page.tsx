import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";
import { PersonaCard } from "@/components/PersonaCard";
import { ValueCard } from "@/components/ValueCard";
import { personas } from "@/lib/personas";
import { values } from "@/lib/values";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Built by a diaspora developer who watched too many brilliant founders get stuck on the tech and marketing.",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="py-20 lg:py-28">
        <Container className="max-w-4xl">
          <span className="eyebrow">About</span>
          <h1 className="display text-hero mt-4">We built this because we needed it.</h1>
          <p className="mt-6 text-xl text-launch-black/75 max-w-3xl">
            DiasporaLaunch is the build-with-you platform we wished existed — created by a diaspora
            full-stack developer who watched too many brilliant founders get stuck on the tech, the
            marketing, and the dual-market puzzle.
          </p>
        </Container>
      </section>

      {/* STORY */}
      <section className="py-16 bg-white/40 border-y border-mist">
        <Container className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <SectionHeading eyebrow="Our story" title="From DMs to a platform." />
          <div className="prose-brand">
            <p>
              Over the years, the same conversation kept happening. <em>&ldquo;My cousin has this amazing idea, but…&rdquo;</em>
              <em>&ldquo;I want to start something on the side, but the tech is overwhelming…&rdquo;</em>
              <em>&ldquo;I paid £2,000 for a website and it&rsquo;s broken…&rdquo;</em>
            </p>
            <p>
              The diaspora has more ideas, more dual-market insight, and more raw hustle than anyone
              gives us credit for. What we&rsquo;re often missing is the technical and strategic layer
              — and a guide who&rsquo;s actually walked the path.
            </p>
            <p>So we built one.</p>
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="Our approach"
            title="We don't sell courses. We build alongside you."
            intro="Every engagement ends with three things in your hands."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                t: "A working asset",
                d: "A site, a funnel, a system, a stack — shipped and live.",
              },
              {
                t: "The skills to maintain it",
                d: "Loom walkthroughs, docs, and the why behind every choice.",
              },
              {
                t: "A network to grow with",
                d: "Peers, mentors, customers, collaborators — diaspora-rooted.",
              },
            ].map((p, i) => (
              <div key={p.t} className="card">
                <div className="display text-diaspora-gold text-h3">0{i + 1}</div>
                <h3 className="display text-h3 mt-3">{p.t}</h3>
                <p className="mt-2 text-launch-black/70">{p.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FOUNDER */}
      <section className="py-20 bg-launch-black text-horizon-cream">
        <Container className="grid lg:grid-cols-[1fr_1.6fr] gap-12 items-center">
          <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-brand border border-horizon-cream/10">
            <Image
              src="/images/founder-hero.jpg"
              alt="Yoseph, founder of DiasporaLaunch"
              fill
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="eyebrow text-diaspora-gold">Meet the founder</span>
            <h2 className="display text-h1 mt-3">Yoseph — Founder & Lead Builder</h2>
            <p className="mt-5 text-horizon-cream/80 max-w-2xl text-lg">
              Full-stack web developer with experience across e-commerce, SEO, digital marketing, AI
              automation, and community projects. Built for clients across Africa, Europe, and North
              America. Started DiasporaLaunch to do for others what the diaspora rarely gets: real,
              practical, build-with-you support.
            </p>
          </div>
        </Container>
      </section>

      {/* VALUES */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Values" title="What we believe — kept honest by receipts." />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <ValueCard key={v.title} {...v} />
            ))}
          </div>
        </Container>
      </section>

      {/* PERSONAS */}
      <section className="py-24 bg-horizon-cream">
        <Container>
          <SectionHeading
            eyebrow="Who we build with"
            title="Four kinds of founders we know by name."
            intro="If you see yourself here, you'll feel at home with us."
          />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {personas.map((p) => (
              <PersonaCard key={p.name} p={p} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
