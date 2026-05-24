import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPublishedProfessions, getProfessionBySlug } from "@/data/professions";
import { getTasksByProfession } from "@/data/tasks";
import { getToolsByProfession } from "@/lib/tools";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { buildCollectionPageSchema, buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/content/MdxComponents";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { CompareTable } from "@/components/content/CompareTable";
import { ToolSummaryCard } from "@/components/content/ToolSummaryCard";
import { PricingGuideTable } from "@/components/content/PricingGuideTable";
import { ComplianceGuideTable } from "@/components/content/ComplianceGuideTable";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqSchema } from "@/components/seo/FaqSchema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";
import type { Tool } from "@/types";

type Params = { profession: string };

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  return getPublishedProfessions().map((p) => ({ profession: p.slug }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { profession } = await params;
  const prof = getProfessionBySlug(profession);
  if (!prof) return {};

  // Use pillar MDX title/description if available
  let title = `Best AI Tools for ${prof.name_plural} in 2026`;
  let description = `Honest, independent reviews of the best AI tools for ${prof.name_plural.toLowerCase()}. In-depth research on every tool — real pros, cons, and pricing.`;

  try {
    const pillar = getMdxBySlug("pillars", profession);
    title = pillar.frontmatter.title;
    description = pillar.frontmatter.description;
  } catch {
    // No pillar MDX yet — use defaults
  }

  const canonical = buildCanonicalUrl(`/for/${profession}`);
  const ogImage = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(title)}&type=pillar`,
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

export default async function PillarPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { profession } = await params;
  const prof = getProfessionBySlug(profession);
  if (!prof) notFound();

  const tools = getToolsByProfession(profession);
  const tasks = getTasksByProfession(profession).filter((t) => t.is_published);

  // Reviews published for this profession
  let reviews: ReturnType<typeof getAllMdx<`reviews/${string}`>>;
  try {
    reviews = getAllMdx(`reviews/${profession}`);
  } catch {
    reviews = [];
  }

  // Comparisons where either tool belongs to this profession
  let comparisons: ReturnType<typeof getAllMdx<"comparisons">>;
  try {
    const toolSlugs = new Set(tools.map((t) => t.slug));
    comparisons = getAllMdx("comparisons").filter(
      (c) =>
        toolSlugs.has(c.frontmatter.tool_a_slug) ||
        toolSlugs.has(c.frontmatter.tool_b_slug),
    );
  } catch {
    comparisons = [];
  }

  // Pillar MDX (optional buyers guide)
  let pillarContent: string | null = null;
  let pillarFaqs: { question: string; answer: string }[] = [];
  try {
    const pillar = getMdxBySlug("pillars", profession);
    pillarContent = pillar.content;
    pillarFaqs = pillar.frontmatter.faqs;
  } catch {
    // No pillar MDX yet
  }

  // Top 3 winners: use top_tool_slugs if set, else top-rated tools
  const topTools =
    prof.top_tool_slugs.length > 0
      ? prof.top_tool_slugs
          .map((s) => tools.find((t) => t.slug === s))
          .filter((t): t is Tool => t !== undefined)
          .slice(0, 3)
      : [...tools].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const pageTitle = `Best AI Tools for ${prof.name_plural}`;
  const canonical = `/for/${profession}`;

  const collectionSchema = buildCollectionPageSchema({
    name: pageTitle,
    description: prof.description,
    url: canonical,
    items: tools.map((t) => ({
      name: t.name,
      url: `/tools/${t.slug}`,
    })),
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: prof.name_plural, href: canonical },
  ];

  const mdxComponentsWithExtras = {
    ...mdxComponents,
    AffiliateCTA,
    AffiliateDisclosure,
    CompareTable,
    ToolSummaryCard,
    PricingGuideTable,
    ComplianceGuideTable,
  };

  return (
    <>
      <JsonLd schema={collectionSchema} />
      {pillarFaqs.length > 0 && <FaqSchema faqs={pillarFaqs} />}

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              Independent AI Tool Reviews
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              Best AI Tools for {prof.name_plural}
              <span className="text-text-muted"> in 2026</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              {prof.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-text-subtle">
              <span>{tools.length} tools reviewed</span>
              <span aria-hidden="true">·</span>
              <span>{reviews.length} in-depth reviews</span>
              <span aria-hidden="true">·</span>
              <span>Updated May 2026</span>
            </div>
          </div>
        </Container>
        {/* Banner image — 80% width, centered */}
        {prof.hero_image_url && (
          <div className="mx-auto w-4/5">
            <Image
              src={prof.hero_image_url}
              alt={prof.hero_image_alt ?? `${prof.name_plural} using AI tools`}
              width={1280}
              height={480}
              className="w-full object-cover"
              priority
            />
          </div>
        )}
      </div>

      <Container className="py-12 md:py-16">
        <div className="space-y-16">

          {/* ── Quick winners ─────────────────────────────────────────────── */}
          {topTools.length > 0 && (
            <section aria-labelledby="quick-winners-heading">
              <h2
                id="quick-winners-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-8"
              >
                Top picks for {prof.name_plural.toLowerCase()}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {topTools.map((tool, index) => (
                  <ToolWinnerCard
                    key={tool.slug}
                    tool={tool}
                    rank={index + 1}
                    professionSlug={profession}
                    hasReview={reviews.some(
                      (r) => r.frontmatter.tool_slug === tool.slug,
                    )}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ── By task ───────────────────────────────────────────────────── */}
          {tasks.length > 0 && (
            <section aria-labelledby="by-task-heading">
              <h2
                id="by-task-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-2"
              >
                Browse by task
              </h2>
              <p className="mb-6 text-text-muted">
                Find the right tool for your specific workflow.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                  <Link
                    key={task.slug}
                    href={`/tasks/${task.slug}`}
                    className="group flex items-start gap-3 rounded-lg border border-border bg-bg-subtle p-4 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-bg text-accent">
                      <TaskIcon />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors duration-150">
                        {task.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-text-muted line-clamp-2">
                        {task.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── All reviewed tools ────────────────────────────────────────── */}
          <section aria-labelledby="all-tools-heading">
            <h2
              id="all-tools-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              All tools we reviewed
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-140 text-sm">
                <thead className="bg-bg-subtle">
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left font-semibold text-text">
                      Tool
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-text">
                      Rating
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-text">
                      Starting price
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-text">
                      {profession === "therapists" ? "HIPAA" : "Free trial"}
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-text">
                      Review
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool) => {
                    const review = reviews.find(
                      (r) => r.frontmatter.tool_slug === tool.slug,
                    );
                    return (
                      <tr
                        key={tool.slug}
                        className="border-b border-border last:border-0 hover:bg-bg-subtle transition-colors duration-150"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-border bg-bg p-1">
                              <Image
                                src={tool.symbol_url ?? tool.logo_url}
                                alt={`${tool.name} logo`}
                                width={40}
                                height={40}
                                className="object-contain"
                              />
                            </div>
                            <div>
                              <Link
                                href={`/tools/${tool.slug}`}
                                className="font-semibold text-text hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                              >
                                {tool.name}
                              </Link>
                              <p className="text-xs text-text-subtle">
                                {tool.tagline}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="font-semibold text-text">
                            {tool.rating.toFixed(1)}
                          </span>
                          <span className="text-text-subtle"> / 5</span>
                        </td>
                        <td className="px-4 py-3 text-text-muted">
                          {tool.starting_price_usd !== null
                            ? `$${tool.starting_price_usd}/mo`
                            : "Custom"}
                        </td>
                        <td className="px-4 py-3">
                          {profession === "therapists" ? (
                            tool.is_hipaa_compliant ? (
                              <span className="text-success font-medium">✓ Yes</span>
                            ) : (
                              <span className="text-text-subtle">—</span>
                            )
                          ) : (
                            tool.has_free_trial ? (
                              <span className="text-success font-medium">✓ {tool.trial_days ? `${tool.trial_days}-day` : "Yes"}</span>
                            ) : tool.has_free_tier ? (
                              <span className="text-success font-medium">✓ Free tier</span>
                            ) : (
                              <span className="text-text-subtle">—</span>
                            )
                          )}
                        </td>
                        <td className="px-4 py-3">
                          {review ? (
                            <Link
                              href={`/for/${profession}/${review.frontmatter.slug}`}
                              className="text-accent underline underline-offset-2 hover:text-accent-hover transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                            >
                              Read review →
                            </Link>
                          ) : (
                            <span className="text-text-subtle text-xs">
                              Coming soon
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Comparisons ───────────────────────────────────────────────── */}
          {comparisons.length > 0 && (
            <section aria-labelledby="comparisons-heading">
              <h2
                id="comparisons-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-6"
              >
                Head-to-head comparisons
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {comparisons.map((comparison) => (
                  <Link
                    key={comparison.slug}
                    href={`/compare/${comparison.slug}`}
                    className="group flex flex-col gap-2 rounded-lg border border-border bg-bg-subtle p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150">
                      {comparison.frontmatter.title}
                    </p>
                    <p className="text-sm text-text-muted line-clamp-2">
                      {comparison.frontmatter.verdict_one_liner}
                    </p>
                    <span className="mt-1 text-sm font-medium text-accent">
                      Read comparison →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── Buyer's guide (MDX) ───────────────────────────────────────── */}
          {pillarContent && (
            <section aria-labelledby="buyers-guide-heading">
              <h2
                id="buyers-guide-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-6"
              >
                Buyer&apos;s guide
              </h2>
              {/* Prose content flows at max-prose width; ToolSummaryCards use not-prose to break out */}
              <div className="mx-auto max-w-3xl">
                <MDXRemote
                  source={pillarContent}
                  components={mdxComponentsWithExtras}
                />
              </div>
            </section>
          )}

        </div>

        {/* ── Affiliate disclosure ─────────────────────────────────────── */}
        <div className="mt-16">
          <AffiliateDisclosure />
        </div>
      </Container>
    </>
  );
}

// ── Sub-components (page-specific, co-located) ────────────────────────────────

function ToolWinnerCard({
  tool,
  rank,
  professionSlug,
  hasReview,
}: {
  tool: Tool;
  rank: number;
  professionSlug: string;
  hasReview: boolean;
}) {
  const reviewPath = hasReview
    ? `/for/${professionSlug}/${tool.slug}-review`
    : `/tools/${tool.slug}`;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-bg-subtle p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
          <Image
            src={tool.symbol_url ?? tool.logo_url}
            alt={`${tool.name} logo`}
            width={48}
            height={48}
            className="object-contain"
            priority={rank === 1}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-accent">#{rank}</span>
            <p className="truncate text-sm font-semibold text-text">
              {tool.name}
            </p>
          </div>
          <p className="text-xs text-text-subtle">
            {tool.rating.toFixed(1)} / 5
          </p>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
        {tool.verdict_short}
      </p>
      <div className="flex items-center gap-2">
        <AffiliateCTA
          slug={tool.affiliate_slug}
          href={tool.website_url}
          label={`Try ${tool.name}`}
          className="flex-1 justify-center text-xs py-2"
        />
        <Link
          href={reviewPath}
          className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-center text-xs font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
        >
          Read review
        </Link>
      </div>
    </div>
  );
}

function TaskIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 5h10M3 8h6M3 11h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
