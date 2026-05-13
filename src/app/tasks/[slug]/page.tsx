import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTasks, getTaskBySlug } from "@/lib/tasks";
import { getToolsByTask } from "@/lib/tools";
import { getProfessionBySlug } from "@/data/professions";
import { getAllMdx } from "@/lib/mdx";
import { buildCanonicalUrl, buildOgImageUrl, buildCollectionPageSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";
import type { Tool } from "@/types";

type Params = { slug: string };

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  return getAllTasks().map((t) => ({ slug: t.slug }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  let task;
  try {
    task = getTaskBySlug(slug);
  } catch {
    return {};
  }

  const title = `Best AI Tools for ${task.name} in 2026`;
  const description = `We tested every AI tool for ${task.name.toLowerCase()}. Here are honest rankings with pros, cons, and pricing.`;
  const canonical = buildCanonicalUrl(`/tasks/${slug}`);
  const ogImage = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(title)}&type=task`,
  );

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function TaskPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  let task;
  try {
    task = getTaskBySlug(slug);
  } catch {
    notFound();
  }

  const tools = getToolsByTask(slug).sort((a: Tool, b: Tool) => b.rating - a.rating);

  // Collect reviews for these tools across all relevant professions
  const reviewMap = buildReviewMap(tools, task.profession_ids);

  const professions = task.profession_ids
    .map((id) => getProfessionBySlug(id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  const canonical = `/tasks/${slug}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Tasks", href: "/tasks" },
    { label: task.name, href: canonical },
  ];

  const collectionSchema = buildCollectionPageSchema({
    name: `Best AI Tools for ${task.name}`,
    description: task.description,
    url: canonical,
    items: tools.map((t) => ({ name: t.name, url: `/tools/${t.slug}` })),
  });

  return (
    <>
      <JsonLd schema={collectionSchema} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <div className="mb-3 flex flex-wrap gap-2">
              {professions.map((p) => (
                <Link
                  key={p.slug}
                  href={`/for/${p.slug}`}
                  className="rounded-full bg-accent-bg px-3 py-0.5 text-xs font-semibold text-accent-text transition-colors duration-150 hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  {p.name_plural}
                </Link>
              ))}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              Best AI tools for{" "}
              <span className="text-accent">{task.name.toLowerCase()}</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {task.description}
            </p>
            <p className="mt-3 text-sm text-text-subtle">
              {tools.length} tool{tools.length !== 1 ? "s" : ""} tested and
              ranked · Updated May 2026
            </p>
          </div>
        </Container>
      </div>

      <Container className="py-12 md:py-16">
        {tools.length === 0 ? (
          <p className="text-text-muted">
            No tools tagged for this task yet. Check back soon.
          </p>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight text-text">
              {tools.length} tool{tools.length !== 1 ? "s" : ""} for{" "}
              {task.name.toLowerCase()}
            </h2>

            {tools.map((tool, index) => (
              <TaskToolCard
                key={tool.slug}
                tool={tool}
                rank={index + 1}
                reviews={reviewMap[tool.slug] ?? []}
              />
            ))}
          </div>
        )}

        {/* ── Related professions ─────────────────────────────────────── */}
        {professions.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-semibold tracking-tight text-text">
              Browse all tools by profession
            </h2>
            <div className="flex flex-wrap gap-3">
              {professions.map((p) => (
                <Link
                  key={p.slug}
                  href={`/for/${p.slug}`}
                  className="rounded-lg border border-border bg-bg-subtle px-4 py-2.5 text-sm font-semibold text-text transition-colors duration-150 hover:bg-bg-muted hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  All AI tools for {p.name_plural.toLowerCase()} →
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16">
          <AffiliateDisclosure />
        </div>
      </Container>
    </>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

type ReviewRef = { professionSlug: string; reviewSlug: string };

function buildReviewMap(
  tools: Tool[],
  professionIds: string[],
): Record<string, ReviewRef[]> {
  const map: Record<string, ReviewRef[]> = {};

  for (const professionSlug of professionIds) {
    let reviews;
    try {
      reviews = getAllMdx(`reviews/${professionSlug}`);
    } catch {
      continue;
    }
    for (const review of reviews) {
      const toolSlug = review.frontmatter.tool_slug;
      if (!tools.some((t) => t.slug === toolSlug)) continue;
      if (!map[toolSlug]) map[toolSlug] = [];
      map[toolSlug]?.push({
        professionSlug,
        reviewSlug: review.frontmatter.slug,
      });
    }
  }

  return map;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TaskToolCard({
  tool,
  rank,
  reviews,
}: {
  tool: Tool;
  rank: number;
  reviews: ReviewRef[];
}) {
  return (
    <article className="rounded-xl border border-border bg-bg-subtle p-6 md:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        {/* Logo + rank */}
        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-center sm:gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-bg p-1.5">
            <Image
              src={tool.logo_url}
              alt={`${tool.name} logo`}
              width={40}
              height={40}
              className="h-auto max-h-8 w-auto max-w-10 object-contain"
            />
          </div>
          <span className="text-xs font-bold text-accent">#{rank}</span>
        </div>

        {/* Body */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-text">
                <Link
                  href={`/tools/${tool.slug}`}
                  className="transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
                >
                  {tool.name}
                </Link>
              </h3>
              <p className="text-sm text-text-subtle">{tool.tagline}</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-accent-bg px-3 py-1 text-sm font-semibold text-accent-text">
              <StarIcon />
              {tool.rating.toFixed(1)} / 5
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            {tool.description_short}
          </p>

          {/* Pricing + compliance chips */}
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip>
              {tool.starting_price_usd !== null
                ? `From $${tool.starting_price_usd}/mo`
                : "Custom pricing"}
            </Chip>
            {tool.has_free_tier && <Chip>Free tier</Chip>}
            {tool.has_free_trial && tool.trial_days && (
              <Chip>{tool.trial_days}-day free trial</Chip>
            )}
            {tool.is_hipaa_compliant && <Chip>HIPAA ✓</Chip>}
            {tool.is_ferpa_compliant && <Chip>FERPA ✓</Chip>}
          </div>

          {/* CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {tool.affiliate_slug && (
              <AffiliateCTA
                slug={tool.affiliate_slug}
                label={`Try ${tool.name}`}
              />
            )}
            <Link
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              View profile
            </Link>
            {reviews.map((r) => {
              const prof = getProfessionBySlug(r.professionSlug);
              return (
                <Link
                  key={r.professionSlug}
                  href={`/for/${r.professionSlug}/${r.reviewSlug}`}
                  className="text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
                >
                  Read {prof?.name ?? r.professionSlug} review →
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
      {children}
    </span>
  );
}

function StarIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.5l1.84 3.73 4.11.6-2.98 2.9.71 4.1L8 10.77l-3.68 1.06.71-4.1L2.05 5.83l4.11-.6L8 1.5z" />
    </svg>
  );
}
