import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { MDXRemote } from "next-mdx-remote/rsc";
import { buildCanonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { mdxComponents } from "@/components/content/MdxComponents";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "Full affiliate disclosure for AiToolCompare. How we earn money, which vendors we work with, and how that doesn't affect our rankings.",
  alternates: { canonical: buildCanonicalUrl("/disclosure") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/disclosure"),
    title: "Affiliate Disclosure — AiToolCompare",
    description: "How AiToolCompare earns money and our affiliate relationships.",
    siteName: siteConfig.name,
  },
};

function getPageContent(slug: string): string {
  const filePath = path.join(process.cwd(), "content", "pages", `${slug}.mdx`);
  return fs.readFileSync(filePath, "utf-8");
}

export default function DisclosurePage() {
  const content = getPageContent("disclosure");

  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Disclosure", href: "/disclosure" }]} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            Affiliate Disclosure
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            How we earn money and what that means for our reviews.
          </p>
        </Container>
      </div>
      <Container className="py-12 md:py-14">
        <div className="mx-auto max-w-prose">
          <MDXRemote source={content} components={mdxComponents} />
        </div>
      </Container>
    </>
  );
}
