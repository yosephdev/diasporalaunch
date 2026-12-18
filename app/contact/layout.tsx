import type { Metadata } from "next";

// The contact page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Contact — Book a free strategy call",
  description:
    "Tell DiasporaLaunch what you're building. Book a free 20-minute strategy call or send a brief — we reply within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
