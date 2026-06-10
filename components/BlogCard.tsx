import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/posts";

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex flex-col h-full">
      <div className="flex items-center justify-between text-xs">
        <span className="eyebrow text-launch-black">{post.category}</span>
        <span className="text-stone-gray">{post.readMinutes} min read</span>
      </div>
      <h3 className="display text-h3 mt-4 group-hover:text-launch-black">{post.title}</h3>
      <p className="mt-2 text-launch-black/70 line-clamp-3">{post.excerpt}</p>
      <div className="mt-6 flex items-center justify-between border-t border-mist pt-4">
        <time className="text-xs text-stone-gray" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
        </time>
        <ArrowUpRight size={18} className="text-launch-black/40 transition group-hover:text-launch-black" />
      </div>
    </Link>
  );
}
