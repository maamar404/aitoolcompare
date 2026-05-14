import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import readingTime from "reading-time";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { buildArticleSchema, buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/content/MdxComponents";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";
import { NewsletterCta } from "@/components/home/NewsletterCta";
import type { BlogFrontmatter } from "@/types";

type Params = { slug: string };

// ISR: 24h for blog content
export const revalidate = 86400;

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  return getAllMdx("blog").map((p) => ({ slug: p.slug }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  let post;
  try {
    post = getMdxBySlug("blog", slug);
  } catch {
    return {};
  }

  const { frontmatter } = post;
  const canonical = buildCanonicalUrl(`/blog/${slug}`);
  const ogFallback = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(frontmatter.title)}&type=blog`,
  );
  const ogImage = frontmatter.cover_image
    ? buildCanonicalUrl(frontmatter.cover_image)
    : ogFallback;

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: frontmatter.title,
      description: frontmatter.description,
      publishedTime: frontmatter.published_at,
      modifiedTime: frontmatter.updated_at,
      authors: [frontmatter.author],
      tags: frontmatter.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: frontmatter.cover_image_alt ?? frontmatter.title }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.description,
      images: [ogImage],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = getMdxBySlug("blog", slug);
  } catch {
    notFound();
  }

  const { frontmatter, content } = post;
  const readingStats = readingTime(content);

  // Related posts: same tag overlap, excluding current
  const relatedPosts = getAllMdx("blog")
    .filter(
      (p) =>
        p.slug !== slug &&
        p.frontmatter.tags.some((t) => frontmatter.tags.includes(t)),
    )
    .sort(
      (a, b) =>
        new Date(b.frontmatter.published_at).getTime() -
        new Date(a.frontmatter.published_at).getTime(),
    )
    .slice(0, 3);

  const canonical = `/blog/${slug}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: frontmatter.title, href: canonical },
  ];

  const articleSchema = buildArticleSchema(frontmatter);

  // Pre-wire NewsletterCta so MDX can render it without props
  const components = {
    ...mdxComponents,
    AffiliateDisclosure,
    NewsletterCta,
  };

  return (
    <>
      <JsonLd schema={articleSchema} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <div className="mb-4 flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-accent-bg px-3 py-0.5 text-xs font-semibold text-accent-text"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              {frontmatter.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {frontmatter.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-text-subtle">
              <span>{frontmatter.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={frontmatter.published_at}>
                {new Date(frontmatter.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span aria-hidden="true">·</span>
              <span>{readingStats.text}</span>
              {frontmatter.updated_at !== frontmatter.published_at && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Updated{" "}
                    <time dateTime={frontmatter.updated_at}>
                      {new Date(frontmatter.updated_at).toLocaleDateString(
                        "en-US",
                        { year: "numeric", month: "short", day: "numeric" },
                      )}
                    </time>
                  </span>
                </>
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* ── Cover image ──────────────────────────────────────────────────── */}
      {frontmatter.cover_image && (
        <Container className="pt-10">
          <div className="mx-auto max-w-prose overflow-hidden rounded-xl border border-border">
            <Image
              src={frontmatter.cover_image}
              alt={frontmatter.cover_image_alt ?? frontmatter.title}
              width={1200}
              height={630}
              className="w-full object-cover"
              priority
            />
          </div>
        </Container>
      )}

      {/* ── Article body ─────────────────────────────────────────────────── */}
      <Container className="py-12 md:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
          {/* Body */}
          <article
            id="main-content"
            className="mx-auto w-full max-w-prose"
          >
            <MDXRemote source={content} components={components} />

            {/* Disclosure only if the post has affiliate links */}
            <div className="mt-12">
              <AffiliateDisclosure />
            </div>
          </article>

          {/* Sidebar: related posts */}
          {relatedPosts.length > 0 && (
            <aside aria-label="Related posts" className="hidden lg:block">
              <div className="sticky top-24 space-y-5">
                <h2 className="text-sm font-semibold uppercase tracking-widest text-text-subtle">
                  Related
                </h2>
                {relatedPosts.map((related) => (
                  <RelatedPostCard
                    key={related.slug}
                    slug={related.slug}
                    frontmatter={related.frontmatter}
                  />
                ))}
              </div>
            </aside>
          )}
        </div>

        {/* ── Related posts (mobile — below article) ─────────────────────── */}
        {relatedPosts.length > 0 && (
          <div className="mt-14 lg:hidden">
            <h2 className="mb-5 text-xl font-semibold tracking-tight text-text">
              Related posts
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <RelatedPostCard
                  key={related.slug}
                  slug={related.slug}
                  frontmatter={related.frontmatter}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Newsletter CTA (server-rendered fallback below article) ─── */}
        <div className="mt-16 border-t border-border pt-14">
          <NewsletterCta />
        </div>
      </Container>
    </>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function RelatedPostCard({
  slug,
  frontmatter,
}: {
  slug: string;
  frontmatter: BlogFrontmatter;
}) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex flex-col gap-2 rounded-xl border border-border bg-bg-subtle p-4 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <div className="flex flex-wrap gap-1.5">
        {frontmatter.tags.slice(0, 1).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-bg-muted px-2 py-0.5 text-xs font-medium text-text-subtle"
          >
            {tag}
          </span>
        ))}
      </div>
      <p className="text-sm font-semibold leading-snug text-text group-hover:text-accent transition-colors duration-150">
        {frontmatter.title}
      </p>
      <time
        dateTime={frontmatter.published_at}
        className="text-xs text-text-subtle"
      >
        {new Date(frontmatter.published_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </time>
    </Link>
  );
}
