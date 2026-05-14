import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { getToolBySlug, getAlternatives } from "@/lib/tools";
import { buildComparisonSchema, buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/content/MdxComponents";
import { ComparisonHero } from "@/components/content/ComparisonHero";
import { VerdictTable } from "@/components/content/VerdictTable";
import { SpecGrid } from "@/components/content/SpecGrid";
import { PickWhenBlock } from "@/components/content/PickWhenBlock";
import { DualCta } from "@/components/content/DualCta";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { AlternativesGrid } from "@/components/content/AlternativesGrid";
import { FaqList } from "@/components/content/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqSchema } from "@/components/seo/FaqSchema";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = { slug: string };

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  try {
    return getAllMdx("comparisons").map((c) => ({ slug: c.slug }));
  } catch {
    return [];
  }
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;

  let frontmatter;
  try {
    ({ frontmatter } = getMdxBySlug("comparisons", slug));
  } catch {
    return {};
  }

  const canonical = buildCanonicalUrl(`/compare/${slug}`);
  const ogImage = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(frontmatter.title)}&type=comparison`,
  );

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
      modifiedTime: frontmatter.last_data_updated_at,
      images: [{ url: ogImage, width: 1200, height: 630, alt: frontmatter.title }],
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

export default async function ComparisonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  let frontmatter!: import("@/types").ComparisonFrontmatter;
  let content!: string;
  try {
    ({ frontmatter, content } = getMdxBySlug("comparisons", slug));
  } catch {
    notFound();
  }

  let toolA!: import("@/types").Tool;
  let toolB!: import("@/types").Tool;
  try {
    toolA = getToolBySlug(frontmatter.tool_a_slug);
    toolB = getToolBySlug(frontmatter.tool_b_slug);
  } catch {
    notFound();
  }

  const comparisonSchema = buildComparisonSchema(toolA, toolB, frontmatter);

  // Alternatives: combine both tools' alternates, deduplicate, exclude the two tools
  const altSlugsA = getAlternatives(toolA.slug, 3).map((t) => t.slug);
  const altSlugsB = getAlternatives(toolB.slug, 3).map((t) => t.slug);
  const alternativeSlugs = [
    ...new Set([...altSlugsA, ...altSlugsB]),
  ].filter((s) => s !== toolA.slug && s !== toolB.slug).slice(0, 3);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Compare", href: "/compare" },
    { label: `${toolA.name} vs ${toolB.name}`, href: `/compare/${slug}` },
  ];

  const FaqListBound = () => <FaqList faqs={frontmatter.faqs} />;
  const SpecGridBound = () => (
    <SpecGrid toolA={frontmatter.tool_a_slug} toolB={frontmatter.tool_b_slug} />
  );

  // Pre-wired PickWhen blocks so MDX authors write <PickWhenA /> / <PickWhenB />
  // without needing to pass array props inline (array JSX props don't reliably
  // survive next-mdx-remote's RSC compilation path).
  const PickWhenA = () => (
    <PickWhenBlock
      tool="a"
      toolSlug={frontmatter.tool_a_slug}
      bullets={frontmatter.pick_a_when}
    />
  );
  const PickWhenB = () => (
    <PickWhenBlock
      tool="b"
      toolSlug={frontmatter.tool_b_slug}
      bullets={frontmatter.pick_b_when}
    />
  );

  // All MDX components available inside comparison files
  const components = {
    ...mdxComponents,
    ComparisonHero,
    VerdictTable,
    SpecGrid: SpecGridBound,
    PickWhenA,
    PickWhenB,
    DualCta,
    AffiliateCTA,
    AffiliateDisclosure,
    AlternativesGrid,
    FaqList: FaqListBound,
  };

  return (
    <>
      {/* JSON-LD: Article (with both tools in mentions) */}
      <JsonLd schema={comparisonSchema} />

      {/* FAQPage schema from frontmatter */}
      {frontmatter.faqs.length > 0 && (
        <FaqSchema faqs={frontmatter.faqs} />
      )}

      {/* Breadcrumbs (includes BreadcrumbList JSON-LD) */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Above-the-fold affiliate disclosure — FTC requirement */}
      <div className="mt-3 px-4 sm:px-6 lg:px-8">
        <AffiliateDisclosure compact />
      </div>

      {/* Above-the-fold hero — always rendered regardless of MDX content */}
      <div className="mt-6">
        <ComparisonHero
          toolA={frontmatter.tool_a_slug}
          toolB={frontmatter.tool_b_slug}
          verdictOneLiner={frontmatter.verdict_one_liner}
        />

        <VerdictTable
          toolA={frontmatter.tool_a_slug}
          toolB={frontmatter.tool_b_slug}
          winnerPrice={frontmatter.winner_price}
          winnerFeatures={frontmatter.winner_features}
          winnerCompliance={frontmatter.winner_compliance}
          winnerSolo={frontmatter.winner_solo}
          winnerTeam={frontmatter.winner_team}
        />
      </div>

      {/* MDX body */}
      <article className="mt-2">
        <MDXRemote source={content} components={components} />
      </article>

      {/* Always-present bottom sections */}
      <DualCta toolA={frontmatter.tool_a_slug} toolB={frontmatter.tool_b_slug} />

      <AffiliateDisclosure />

      {alternativeSlugs.length > 0 && (
        <AlternativesGrid toolSlugs={alternativeSlugs} />
      )}
    </>
  );
}
