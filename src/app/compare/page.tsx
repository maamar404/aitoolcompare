import { Suspense } from "react";
import type { Metadata } from "next";
import { buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getCompareToolList, findPair, canonicalizeSlugPair } from "@/lib/compare";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { ComparisonPicker } from "@/components/compare/ComparisonPicker";
import { SideBySideDisplay } from "@/components/compare/SideBySideDisplay";

export const metadata: Metadata = {
  title: "Compare AI Tools — Side-by-Side",
  description:
    "Pick any two AI tools and compare them side-by-side. Pricing, compliance, features, and honest editorial verdicts.",
  alternates: { canonical: buildCanonicalUrl("/compare") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/compare"),
    title: "Compare AI Tools — AiToolCompare",
    description: "Side-by-side comparison of AI tools. Honest, independent.",
    images: [{ url: buildOgImageUrl(), width: 1200, height: 630, alt: "Compare AI Tools" }],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Compare AI Tools — AiToolCompare",
    description: "Side-by-side comparison of AI tools. Honest, independent.",
    images: [buildOgImageUrl()],
  },
};

type SearchParams = {
  a?: string;
  b?: string;
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { a, b } = await searchParams;
  const tools = getCompareToolList();

  // Resolve pair if both params present
  let pair: [import("@/types").Tool, import("@/types").Tool] | null = null;
  if (a && b && a !== b) {
    try {
      const [slugA, slugB] = canonicalizeSlugPair(a, b);
      pair = findPair(slugA, slugB);
    } catch {
      pair = null;
    }
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Compare", href: "/compare" },
  ];

  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            Compare AI tools
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            Pick two tools and see an honest side-by-side comparison.
          </p>
        </Container>
      </div>

      <Container className="py-10 md:py-12">
        <div className="space-y-10">
          {/* Picker — Client Component, Suspense required for useSearchParams */}
          <Suspense>
            <ComparisonPicker tools={tools} />
          </Suspense>

          {/* Results */}
          {pair ? (
            <SideBySideDisplay toolA={pair[0]} toolB={pair[1]} />
          ) : a && b && a === b ? (
            <p className="rounded-xl border border-border bg-bg-subtle px-6 py-8 text-center text-text-muted">
              Please select two different tools to compare.
            </p>
          ) : (
            <div className="rounded-xl border border-border bg-bg-subtle px-6 py-12 text-center">
              <p className="text-lg font-medium text-text">
                Select two tools above to start comparing
              </p>
              <p className="mt-2 text-sm text-text-muted">
                {tools.length} tools available. Results update instantly and the URL is shareable.
              </p>
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
