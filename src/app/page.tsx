import type { Metadata } from "next";
import { buildWebSiteSchema, buildOrganizationSchema, buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { TrustBlock } from "@/components/home/TrustBlock";
import { ProfessionGrid } from "@/components/home/ProfessionGrid";
import { PopularTools } from "@/components/home/PopularTools";
import { FeaturedComparisons } from "@/components/home/FeaturedComparisons";
import { ComparisonToolTeaser } from "@/components/home/ComparisonToolTeaser";
import { LatestBlog } from "@/components/home/LatestBlog";
import { NewsletterCta } from "@/components/home/NewsletterCta";

// ISR: revalidate home page every hour
export const revalidate = 3600;

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  alternates: { canonical: buildCanonicalUrl("/") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/"),
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [
      {
        url: buildOgImageUrl(),
        width: 1200,
        height: 630,
        alt: siteConfig.defaultTitle,
      },
    ],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [buildOgImageUrl()],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const webSiteSchema = buildWebSiteSchema();
  const orgSchema = buildOrganizationSchema();

  return (
    <>
      <JsonLd schema={webSiteSchema} />
      <JsonLd schema={orgSchema} />

      <Hero />
      <TrustBlock />
      <ProfessionGrid />
      <PopularTools />
      <FeaturedComparisons />
      <ComparisonToolTeaser />
      <LatestBlog />
      <NewsletterCta />
    </>
  );
}
