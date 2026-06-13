"use client";

import { useState } from "react";
import { ArrowRight, Mail, CalendarCheck, Loader2 } from "lucide-react";
import { Container } from "@/components/Container";
import { LinkButton } from "@/components/Button";
import { site } from "@/lib/site-config";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "", honeypot: "" });

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Try again or email us directly.");
    }
  }

  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div>
            <span className="eyebrow">Contact</span>
            <h1 className="display text-hero mt-4">Let&rsquo;s build something.</h1>
            <p className="mt-6 text-xl text-launch-black/75 max-w-xl">
              Tell us about your business, what you&rsquo;re trying to ship, and where you&rsquo;re stuck.
              We reply within one business day.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl">
              <a
                href={site.calendly}
                className="card hover:-translate-y-0.5 transition flex items-start gap-3"
              >
                <div className="grid place-items-center h-10 w-10 rounded-[12px] bg-launch-black text-diaspora-gold">
                  <CalendarCheck size={18} />
                </div>
                <div>
                  <div className="display font-bold">Book a call</div>
                  <div className="text-sm text-stone-gray">Free 20-min strategy chat</div>
                </div>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="card hover:-translate-y-0.5 transition flex items-start gap-3"
              >
                <div className="grid place-items-center h-10 w-10 rounded-[12px] bg-launch-black text-diaspora-gold">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="display font-bold">Email us</div>
                  <div className="text-sm text-stone-gray">{site.email}</div>
                </div>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card-dark border-horizon-cream/15">
            {status === "success" ? (
              <div className="text-center py-10">
                <div className="display text-diaspora-gold text-h2">Thanks.</div>
                <p className="mt-3 text-horizon-cream/80">
                  Your brief landed. We&rsquo;ll be in touch within one business day. Often faster.
                </p>
              </div>
            ) : (
              <>
                <h2 className="display text-h2 text-horizon-cream">Send us a brief</h2>

                {/* honeypot — visually hidden */}
                <label
                  aria-hidden="true"
                  className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                >
                  Don&apos;t fill this
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => update("honeypot", e.target.value)}
                  />
                </label>

                <div className="mt-6 grid gap-4">
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.18em] text-horizon-cream/60">Your name</span>
                    <input
                      required
                      name="name"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      disabled={status === "loading"}
                      className="mt-1 w-full rounded-[12px] border border-horizon-cream/15 bg-launch-black px-4 py-3 text-horizon-cream placeholder:text-horizon-cream/40 focus:outline-none focus:border-diaspora-gold disabled:opacity-60"
                      placeholder="Sade O."
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.18em] text-horizon-cream/60">Email</span>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      disabled={status === "loading"}
                      className="mt-1 w-full rounded-[12px] border border-horizon-cream/15 bg-launch-black px-4 py-3 text-horizon-cream placeholder:text-horizon-cream/40 focus:outline-none focus:border-diaspora-gold disabled:opacity-60"
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.18em] text-horizon-cream/60">What are you building?</span>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      disabled={status === "loading"}
                      className="mt-1 w-full rounded-[12px] border border-horizon-cream/15 bg-launch-black px-4 py-3 text-horizon-cream placeholder:text-horizon-cream/40 focus:outline-none focus:border-diaspora-gold disabled:opacity-60"
                      placeholder="Tell us about the business and where you're stuck…"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold mt-6 w-full disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send brief <ArrowRight size={16} />
                    </>
                  )}
                </button>

                {status === "error" && errorMsg && (
                  <p className="mt-3 text-xs text-sankofa-red">{errorMsg}</p>
                )}
              </>
            )}
          </form>
        </Container>
      </section>

      <section className="py-16 bg-horizon-cream">
        <Container>
          <h2 className="display text-h2">Or just say hi.</h2>
          <p className="mt-3 text-launch-black/75 max-w-2xl">
            We&rsquo;re active on YouTube, LinkedIn, and Twitter. DMs are open. Tell us what you&rsquo;re building.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={site.social.youtube} variant="outline">YouTube</LinkButton>
            <LinkButton href={site.social.linkedin} variant="outline">LinkedIn</LinkButton>
            <LinkButton href={site.social.twitter} variant="outline">Twitter</LinkButton>
            <LinkButton href={site.social.instagram} variant="outline">Instagram</LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}
