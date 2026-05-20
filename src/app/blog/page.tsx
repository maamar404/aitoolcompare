import type { Metadata } from "next";
import { getAllMdx } from "@/lib/mdx";
import { buildCanonicalUrl, buildOgImageUrl, buildBlogIndexSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";
import { BlogList } from "@/components/blog/BlogList";
import { BlogSearch } from "@/components/blog/BlogSearch";

// ISR: 1h so new posts appear quickly
export const revalidate = 3600;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Industry analysis, deep dives, and honest opinions on AI tools for professionals — therapists, real estate agents, teachers, and more.",
  alternates: { canonical: buildCanonicalUrl("/blog") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/blog"),
    title: "Blog — Toolentra",
    description:
      "Industry analysis, deep dives, and honest opinions on AI tools for professionals — therapists, real estate agents, teachers, and more.",
    images: [
      {
        url: buildOgImageUrl(
          `/api/og?title=${encodeURIComponent("Blog")}&type=index`,
        ),
        width: 1200,
        height: 630,
        alt: "Toolentra Blog",
      },
    ],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Toolentra",
    description:
      "Industry analysis, deep dives, and honest opinions on AI tools for professionals — therapists, real estate agents, teachers, and more.",
    images: [
      buildOgImageUrl(
        `/api/og?title=${encodeURIComponent("Blog")}&type=index`,
      ),
    ],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function BlogIndexPage() {
  // Sort newest first
  const posts = getAllMdx("blog").sort(
    (a, b) =>
      new Date(b.frontmatter.published_at).getTime() -
      new Date(a.frontmatter.published_at).getTime(),
  );

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
  ];

  const blogSchema = buildBlogIndexSchema(
    posts.map((p) => ({
      slug: p.slug,
      title: p.frontmatter.title,
      datePublished: p.frontmatter.published_at,
      author: p.frontmatter.author,
    })),
  );

  return (
    <>
      <JsonLd schema={blogSchema} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              Blog
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Industry analysis, deep dives, and honest opinions. No vendor
              sponsorships. No AI hype.
            </p>
            <p className="mt-2 text-sm text-text-subtle">
              {posts.length} post{posts.length !== 1 ? "s" : ""} published
            </p>
          </div>
        </Container>
      </div>

      <Container className="py-12 md:py-16">
        {/* Search — loads Fuse.js index on focus, not on page load */}
        <div className="mb-8 max-w-lg">
          <BlogSearch />
        </div>

        {/* Post list — server-rendered, no JS required */}
        <BlogList posts={posts} />
      </Container>
    </>
  );
}
