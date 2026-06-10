import { Container } from "./Container";
import { LinkButton } from "./Button";
import { site } from "@/lib/site-config";

export function CTASection() {
  return (
    <section className="mt-24">
      <Container>
        <div className="relative overflow-hidden rounded-brand bg-launch-black text-horizon-cream p-10 md:p-16">
          <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-diaspora-gold/30 blur-3xl" />
          <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-sankofa-red/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="eyebrow text-diaspora-gold">Ready when you are</span>
            <h2 className="display text-h1 mt-3">Stop scrolling. Start shipping.</h2>
            <p className="mt-4 text-horizon-cream/80 text-lg">
              Book a free 20-minute strategy call. No pitch. Just a plan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/contact" variant="gold">
                Book a strategy call
              </LinkButton>
              <LinkButton href={site.social.youtube} variant="outline" className="border-horizon-cream/30 text-horizon-cream hover:bg-horizon-cream hover:text-launch-black">
                Watch on YouTube
              </LinkButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
