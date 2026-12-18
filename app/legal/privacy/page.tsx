import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <span className="eyebrow">Legal</span>
        <h1 className="display text-h1 mt-4">Privacy Policy</h1>
        <p className="mt-3 text-sm text-stone-gray">Last updated: June 2026</p>
        <div className="prose-brand mt-10">
          <p>
            DiasporaLaunch (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy. This page explains what data we
            collect, how we use it, and the choices you have. This is a working draft — replace with
            your finalized legal copy before launch.
          </p>
          <h2>Information we collect</h2>
          <p>
            We collect information you provide directly (name, email, message contents), data from
            our analytics (pages visited, anonymized device data), and anything you give us during
            a paid engagement.
          </p>
          <h2>How we use it</h2>
          <p>
            To respond to inquiries, deliver our services, send the newsletter you signed up for,
            improve the site, and meet legal obligations. We never sell your data.
          </p>
          <h2>Your rights</h2>
          <p>
            You can request a copy of your data, ask for corrections, or have it deleted by emailing
            {" "}
            {site.email}. We comply with GDPR and CCPA.
          </p>
          <h2>Cookies</h2>
          <p>
            We use a small set of cookies for analytics and remembering preferences. You can block
            them in your browser without breaking the site.
          </p>
          <h2>Contact</h2>
          <p>For privacy questions, email {site.email}.</p>
        </div>
      </Container>
    </section>
  );
}
