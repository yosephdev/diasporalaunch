import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { BlogCard } from "@/components/BlogCard";
import { CTASection } from "@/components/CTASection";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description: "Field notes from the build — practical guides for African diaspora founders building online businesses.",
};

export default function BlogPage() {
  return (
    <>
      <section className="py-20 lg:py-24">
        <Container className="max-w-4xl">
          <span className="eyebrow">The Launchpad</span>
          <h1 className="display text-hero mt-4">Field notes from the build.</h1>
          <p className="mt-6 text-xl text-launch-black/75">
            Tactical guides, founder stories, and stack reviews — written from real builds, not Twitter takes.
          </p>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
