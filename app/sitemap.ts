import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";

// Bump when page content changes so crawlers get an honest "last modified".
const CONTENT_UPDATED = new Date("2026-12-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const routes = [
    "",
    "/about",
    "/services",
    "/programs",
    "/pricing",
    "/blog",
    "/community",
    "/contact",
    "/legal/privacy",
    "/legal/terms",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const dynamic = [
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];

  return [...routes, ...dynamic];
}
