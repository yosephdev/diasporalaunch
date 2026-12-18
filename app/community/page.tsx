import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { LinkButton } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Community",
  alternates: { canonical: "/community" },
  description:
    "The DiasporaLaunch community for African diaspora founders building in public — office hours, co-working, and peer support. Join the waitlist.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <span className="eyebrow">Community · opening soon</span>
            <h1 className="display text-hero mt-4">A room full of diaspora founders building in public.</h1>
            <p className="mt-6 text-xl text-launch-black/75">
              Weekly office hours, monthly virtual co-working, a member-only resource library, and the
              kind of conversations you won&rsquo;t find in any course. We&rsquo;re opening the doors
              to a small founding group first.
            </p>
            <div className="mt-8">
              <p className="mb-3 text-sm font-medium text-launch-black/80">
                Join the waitlist — we&rsquo;ll email you the invite when it opens.
              </p>
              <NewsletterForm source="community_waitlist" />
            </div>
            <div className="mt-4">
              <LinkButton href="/contact" variant="outline">Have questions?</LinkButton>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-brand border border-launch-black/10 shadow-[0_30px_80px_-34px_rgba(14,14,16,0.45)]">
            <Image
              src="/images/community.jpg"
              alt="Diaspora founders collaborating in a coworking space"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-16 bg-horizon-cream">
        <Container>
          <SectionHeading eyebrow="What's planned" title="The channels you'll live in." />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { c: "#intros", d: "Tell the room who you are, where you're building, what you need." },
              { c: "#ask-anything", d: "Tech, marketing, pricing, legal — get answers from peers and the team." },
              { c: "#builds-in-public", d: "Daily ship logs. Show the receipts." },
              { c: "#wins", d: "Celebrate first dollars, first 1k, first 10k. Loudly." },
              { c: "#jobs-and-collabs", d: "Hire each other. Partner with each other." },
              { c: "#office-hours", d: "Weekly live calls with founders + Yoseph." },
            ].map((ch) => (
              <div key={ch.c} className="card">
                <div className="font-mono text-sm text-sankofa-red">{ch.c}</div>
                <p className="mt-3 text-launch-black/80">{ch.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-launch-black text-horizon-cream">
        <Container className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow text-diaspora-gold">The Launchpad</span>
            <h2 className="display text-h1 mt-3">Get the weekly newsletter.</h2>
            <p className="mt-5 text-horizon-cream/75 max-w-md">
              Diaspora founder wins, tools, and plays of the week. One short, useful email every
              Tuesday.
            </p>
            <div className="mt-6"><NewsletterForm theme="dark" /></div>
          </div>
          <div className="card-dark border-horizon-cream/15">
            <h3 className="display text-h3">What you&rsquo;ll get in your inbox</h3>
            <ul className="mt-4 space-y-2 text-horizon-cream/80 text-sm">
              <li>• One founder win, with the playbook behind it</li>
              <li>• One tool worth installing this week</li>
              <li>• One short essay on building between two worlds</li>
              <li>• One opportunity (cohort, podcast, grant, job)</li>
            </ul>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
