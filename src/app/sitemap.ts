import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllTools } from "@/lib/tools";
import { getPublishedProfessions } from "@/data/professions";
import { tasks } from "@/data/tasks";
import { getAllMdx } from "@/lib/mdx";

function url(path: string): string {
  return `${siteConfig.url}${path}`;
}

type SitemapEntry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // ── Static pages ────────────────────────────────────────────────────────────

  const staticPages: SitemapEntry[] = [
    { url: url("/"), lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: url("/compare"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/blog"), lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: url("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: url("/disclosure"), lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: url("/privacy"), lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: url("/terms"), lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: url("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  // ── Profession landing pages (/for/[profession]) ─────────────────────────

  const professions = getPublishedProfessions();

  const professionPages: SitemapEntry[] = professions.map((p) => ({
    url: url(`/for/${p.slug}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // ── Tool master profiles (/tools/[slug]) ────────────────────────────────

  const toolPages: SitemapEntry[] = getAllTools().map((tool) => ({
    url: url(`/tools/${tool.slug}`),
    lastModified: new Date(tool.last_data_updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // ── Task hub pages (/tasks/[slug]) ─────────────────────────────────────

  const taskPages: SitemapEntry[] = tasks
    .filter((t) => t.is_published)
    .map((task) => ({
      url: url(`/tasks/${task.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // ── Review pages (/for/[profession]/[slug]) ─────────────────────────────
  // Reviews live in content/reviews/[profession]/[slug].mdx.

  const reviewPages: SitemapEntry[] = professions.flatMap((profession) => {
    let results: ReturnType<typeof getAllMdx<`reviews/${string}`>>;
    try {
      results = getAllMdx(`reviews/${profession.slug}`);
    } catch {
      return [];
    }
    return results.map((r) => ({
      url: url(`/for/${profession.slug}/${r.slug}`),
      lastModified: new Date(r.frontmatter.last_data_updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));
  });

  // ── Comparison pages (/compare/[slug]) ──────────────────────────────────

  let comparisons: ReturnType<typeof getAllMdx<"comparisons">>;
  try {
    comparisons = getAllMdx("comparisons");
  } catch {
    comparisons = [];
  }

  const comparisonPages: SitemapEntry[] = comparisons.map((r) => ({
    url: url(`/compare/${r.slug}`),
    lastModified: new Date(r.frontmatter.last_data_updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // ── Blog posts (/blog/[slug]) ────────────────────────────────────────────

  let blogPosts: ReturnType<typeof getAllMdx<"blog">>;
  try {
    blogPosts = getAllMdx("blog");
  } catch {
    blogPosts = [];
  }

  const blogPages: SitemapEntry[] = blogPosts.map((r) => ({
    url: url(`/blog/${r.slug}`),
    lastModified: new Date(r.frontmatter.updated_at ?? r.frontmatter.published_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...professionPages,
    ...toolPages,
    ...taskPages,
    ...reviewPages,
    ...comparisonPages,
    ...blogPages,
  ];
}
