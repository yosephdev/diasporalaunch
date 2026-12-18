import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <span className="eyebrow">Legal</span>
        <h1 className="display text-h1 mt-4">Terms of Service</h1>
        <p className="mt-3 text-sm text-stone-gray">Last updated: June 2026</p>
        <div className="prose-brand mt-10">
          <p>
            These terms govern your use of DiasporaLaunch. By using the site or any paid offering, you
            agree to these terms. This is a working draft — replace with your finalized legal copy
            before launch.
          </p>
          <h2>Services</h2>
          <p>
            Specific deliverables, timelines, and payment terms for paid engagements are described in
            the individual statement of work or program agreement you sign.
          </p>
          <h2>Payments</h2>
          <p>
            Payments are processed via Stripe. Failed payments may pause service. Refund eligibility
            is described per-offering on the pricing page and contract.
          </p>
          <h2>Intellectual property</h2>
          <p>
            You own the assets we create for you. We may showcase work as case studies with your
            consent.
          </p>
          <h2>Liability</h2>
          <p>
            Services are provided &ldquo;as is.&rdquo; Our liability is limited to the amount paid for the
            service in the past 90 days.
          </p>
          <h2>Contact</h2>
          <p>Questions: hello@diasporalaunch.com.</p>
        </div>
      </Container>
    </section>
  );
}
