import type { MetadataRoute } from "next";
import { getPosts } from "./blog/posts";
import { profile } from "./content";

// The main page, the write-ups list and one URL per write-up. lastModified is left out on purpose (no build-time clock).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.site, changeFrequency: "monthly", priority: 1 },
    { url: `${profile.site}/blog`, changeFrequency: "monthly", priority: 0.8 },
    ...getPosts().map((p) => ({ url: `${profile.site}/blog/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
