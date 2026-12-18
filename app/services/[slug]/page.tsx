import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site-config";
import { CTASection } from "@/components/CTASection";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return { title: "Service" };
  return {
    title: s.title,
    description: s.tagline,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${site.url}/services/${s.slug}`,
          serviceType: s.title,
          areaServed: ["GB", "EU", "US", "CA", "AU"],
          audience: { "@type": "Audience", audienceType: "African diaspora entrepreneurs" },
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <section className="py-20 lg:py-24">
        <Container className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 items-start">
          <div>
            <span className="eyebrow">Service</span>
            <h1 className="display text-hero mt-4">{s.title}</h1>
            <p className="mt-6 text-xl text-launch-black/75">{s.tagline}</p>
            <p className="mt-5 text-launch-black/75 max-w-2xl">{s.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/contact" variant="primary">
                Start this build <ArrowRight size={16} />
              </LinkButton>
              <LinkButton href="/services" variant="outline">
                Other services
              </LinkButton>
            </div>
          </div>
          <aside className="card">
            <div className="text-xs uppercase tracking-[0.18em] text-stone-gray">Investment</div>
            <div className="mt-2 display text-h2">{s.priceUSD}</div>
            <div className="text-sm text-stone-gray">{s.priceGBP}</div>
            <hr className="my-5 border-mist" />
            <div className="text-xs uppercase tracking-[0.18em] text-stone-gray">Best for</div>
            <p className="mt-2 text-sm">{s.bestFor}</p>
          </aside>
        </Container>
      </section>

      <section className="py-16 bg-horizon-cream">
        <Container className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="display text-h2">What you get.</h2>
            <ul className="mt-6 space-y-3">
              {s.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-continental-green" />
                  <span className="text-launch-black/85">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-h2">How we run it.</h2>
            <div className="mt-6 space-y-4">
              {s.process.map((p, i) => (
                <div key={p.step} className="card">
                  <div className="flex items-center gap-3">
                    <div className="grid place-items-center h-8 w-8 rounded-full bg-launch-black text-diaspora-gold display font-bold text-sm">
                      {i + 1}
                    </div>
                    <h3 className="display text-h3">{p.step}</h3>
                  </div>
                  <p className="mt-3 text-launch-black/75">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
