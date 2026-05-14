import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPublishedProfessions } from "@/data/professions";
import { getAllMdx, getMdxBySlug } from "@/lib/mdx";
import { getToolBySlug, getAlternatives } from "@/lib/tools";
import { buildReviewSchema, buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { mdxComponents } from "@/components/content/MdxComponents";
import { Hero } from "@/components/content/Hero";
import { TldrBox } from "@/components/content/TldrBox";
import { ProsCons } from "@/components/content/ProsCons";
import { PricingTable } from "@/components/content/PricingTable";
import { VerdictBlock } from "@/components/content/VerdictBlock";
import { BestForBox } from "@/components/content/BestForBox";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { AlternativesGrid } from "@/components/content/AlternativesGrid";
import { FaqList } from "@/components/content/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqSchema } from "@/components/seo/FaqSchema";
import { JsonLd } from "@/components/seo/JsonLd";

type Params = { profession: string; slug: string };

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  return getPublishedProfessions().flatMap((profession) => {
    try {
      return getAllMdx(`reviews/${profession.slug}`).map((review) => ({
        profession: profession.slug,
        slug: review.frontmatter.slug,
      }));
    } catch {
      return [];
    }
  });
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { profession, slug } = await params;

  let frontmatter;
  try {
    ({ frontmatter } = getMdxBySlug(`reviews/${profession}`, slug));
  } catch {
    return {};
  }

  const canonical = buildCanonicalUrl(`/for/${profession}/${slug}`);
  const ogImage = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(frontmatter.title)}&type=review`,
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

export default async function ReviewPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { profession, slug } = await params;

  let frontmatter, content;
  try {
    ({ frontmatter, content } = getMdxBySlug(`reviews/${profession}`, slug));
  } catch {
    notFound();
  }

  let tool;
  try {
    tool = getToolBySlug(frontmatter.tool_slug);
  } catch {
    notFound();
  }

  const alternatives = getAlternatives(tool.slug, 3);
  const reviewSchemas = buildReviewSchema(tool, frontmatter);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: tool.primary_profession_ids[0]
        ? profession.charAt(0).toUpperCase() + profession.slice(1)
        : "Reviews",
      href: `/for/${profession}` },
    { label: frontmatter.title, href: `/for/${profession}/${slug}` },
  ];

  // Pre-wire FaqList with frontmatter faqs so MDX authors write <FaqList /> without props
  const FaqListBound = () => <FaqList faqs={frontmatter.faqs} />;

  // All MDX components available inside review files
  const components = {
    ...mdxComponents,
    Hero,
    TldrBox,
    ProsCons,
    PricingTable,
    VerdictBlock,
    BestForBox,
    AffiliateCTA,
    AffiliateDisclosure,
    AlternativesGrid,
    FaqList: FaqListBound,
  };

  return (
    <>
      {/* JSON-LD: Review + SoftwareApplication */}
      <JsonLd schema={reviewSchemas} />

      {/* Breadcrumbs (includes BreadcrumbList JSON-LD) */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Above-the-fold affiliate disclosure — FTC requirement */}
      <div className="mt-3 px-4 sm:px-6 lg:px-8">
        <AffiliateDisclosure compact />
      </div>

      {/* FAQPage schema — rendered invisibly from frontmatter */}
      {frontmatter.faqs.length > 0 && (
        <FaqSchema faqs={frontmatter.faqs} />
      )}

      {/* MDX content */}
      <article className="mt-6">
        <MDXRemote source={content} components={components} />
      </article>

      {/* Always-present bottom sections */}
      <AffiliateDisclosure />

      {alternatives.length > 0 && (
        <AlternativesGrid
          toolSlugs={alternatives.map((t) => t.slug)}
        />
      )}
    </>
  );
}
