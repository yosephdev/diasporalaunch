import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./Container";
import { footerLinks, site } from "@/lib/site-config";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="mt-24 bg-launch-black text-horizon-cream">
      <Container className="py-16 grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-horizon-cream/70">
            Build your business between two worlds. The build-with-you platform for African diaspora entrepreneurs.
          </p>
          <div className="mt-6">
            <NewsletterForm theme="dark" />
          </div>
        </div>
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="display text-sm uppercase tracking-[0.18em] text-diaspora-gold">
              {heading}
            </h3>
            <ul className="mt-4 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-horizon-cream/75 hover:text-diaspora-gold transition"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-horizon-cream/10">
        <Container className="py-6 flex flex-col gap-4 sm:flex-row items-center justify-between text-xs text-horizon-cream/55">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href={site.social.youtube} className="hover:text-diaspora-gold">YouTube</a>
            <a href={site.social.linkedin} className="hover:text-diaspora-gold">LinkedIn</a>
            <a href={site.social.twitter} className="hover:text-diaspora-gold">Twitter</a>
            <a href={site.social.instagram} className="hover:text-diaspora-gold">Instagram</a>
            <a href={site.social.tiktok} className="hover:text-diaspora-gold">TikTok</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
