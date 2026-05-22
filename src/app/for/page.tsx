import type { Metadata } from "next";
import { getPublishedProfessions } from "@/data/professions";
import { getToolsByProfession } from "@/lib/tools";
import { buildCanonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProfessionsSearch } from "@/components/professions/ProfessionsSearch";

export const metadata: Metadata = {
  title: "AI Tools by Profession — Find Tools Built for Your Role",
  description:
    "Browse independent AI tool reviews organised by profession. We cover therapists, real estate agents, teachers, and more — with honest pros, cons, and pricing.",
  alternates: { canonical: buildCanonicalUrl("/for") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/for"),
    title: "AI Tools by Profession",
    description:
      "Independent AI tool reviews organised by profession. Honest rankings with real pros, cons, and pricing.",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tools by Profession",
    description:
      "Independent AI tool reviews organised by profession. Honest rankings with real pros, cons, and pricing.",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "AI Tools by Profession",
  url: buildCanonicalUrl("/for"),
  description:
    "Independent AI tool reviews organised by profession.",
};

export default function ProfessionsIndexPage() {
  const professions = getPublishedProfessions().map((prof) => ({
    ...prof,
    toolCount: getToolsByProfession(prof.slug).length,
  }));

  return (
    <>
      <JsonLd schema={collectionSchema} />

      {/* Hero */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
              By profession
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              Find AI tools built for your role
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              General AI rankings don&apos;t account for HIPAA compliance, MLS
              integrations, or FERPA requirements. We review tools the way your
              profession actually uses them.
            </p>
          </div>
        </Container>
      </div>

      {/* Search + grid */}
      <Container className="py-12 md:py-16">
        <ProfessionsSearch professions={professions} />
      </Container>
    </>
  );
}
