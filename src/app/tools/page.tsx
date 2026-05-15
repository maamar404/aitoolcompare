import { Suspense } from "react";
import type { Metadata } from "next";
import { buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getAllTools } from "@/lib/tools";
import { getPublishedProfessions } from "@/data/professions";
import { categories } from "@/data/categories";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { ToolsGrid } from "@/components/tools/ToolsGrid";

export const metadata: Metadata = {
  title: "All AI Tools — Reviewed & Compared",
  description:
    "Browse every AI tool we've reviewed. Filter by profession, category, free tier, HIPAA compliance, and more. Honest, independent ratings.",
  alternates: { canonical: buildCanonicalUrl("/tools") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/tools"),
    title: "All AI Tools — AiToolCompare",
    description: "Browse every AI tool we've reviewed. Filter by profession, category, free tier, HIPAA compliance, and more.",
    images: [{ url: buildOgImageUrl(), width: 1200, height: 630, alt: "All AI Tools" }],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "All AI Tools — AiToolCompare",
    description: "Browse every AI tool we've reviewed. Filter by profession, category, free tier, HIPAA compliance.",
    images: [buildOgImageUrl()],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "All Tools", href: "/tools" },
];

export default function ToolsPage() {
  const tools = getAllTools();
  const professions = getPublishedProfessions();

  return (
    <>
      {/* Hero */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              All AI tools
            </h1>
            <p className="mt-4 text-lg text-text-muted">
              {tools.length} tools reviewed. Filter by profession, category, or compliance requirement.
            </p>
          </div>

          {/* Stats row */}
          <div className="mt-8 flex flex-wrap gap-6">
            {[
              { label: "Tools reviewed", value: tools.length },
              { label: "With free tier", value: tools.filter((t) => t.has_free_tier).length },
              { label: "HIPAA compliant", value: tools.filter((t) => t.is_hipaa_compliant).length },
              { label: "Professions covered", value: professions.length },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
                <p className="text-sm text-text-subtle">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Grid + filters */}
      <Container className="py-10 md:py-12">
        <Suspense>
          <ToolsGrid
            tools={tools}
            categories={categories}
            professions={professions}
          />
        </Suspense>
      </Container>
    </>
  );
}
