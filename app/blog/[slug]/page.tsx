import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site-config";
import { CTASection } from "@/components/CTASection";
import { getPost, posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return { title: "Post" };
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      url: `/blog/${p.slug}`,
      publishedTime: p.date,
    },
  };
}

function renderMarkdownish(content: string) {
  // Lightweight renderer — splits on blank lines, supports ## and ###
  const blocks = content.trim().split(/\n\s*\n/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={i} className="display text-h2 mt-12 mb-4">
          {trimmed.replace(/^## /, "")}
        </h2>
      );
    }
    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={i} className="display text-h3 mt-8 mb-3">
          {trimmed.replace(/^### /, "")}
        </h3>
      );
    }
    return (
      <p key={i} className="mb-5">
        {trimmed}
      </p>
    );
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url: `${site.url}/blog/${post.slug}`,
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          author: { "@type": "Person", name: site.founder, url: `${site.url}/about` },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <Link href="/blog" className="text-sm text-stone-gray inline-flex items-center gap-1 hover:text-launch-black">
            <ArrowLeft size={14} /> All posts
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs">
            <span className="eyebrow text-launch-black">{post.category}</span>
            <span className="text-stone-gray">
              {post.readMinutes} min read · {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </span>
          </div>
          <h1 className="display text-hero mt-4">{post.title}</h1>
          <p className="mt-5 text-xl text-launch-black/75 serif italic">{post.excerpt}</p>
          <article className="prose-brand mt-12">{renderMarkdownish(post.content)}</article>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
