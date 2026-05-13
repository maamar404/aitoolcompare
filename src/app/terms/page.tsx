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
  title: "Terms of Use",
  description:
    "AiToolCompare terms of use. How you may use this site and our content.",
  alternates: { canonical: buildCanonicalUrl("/terms") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/terms"),
    title: "Terms of Use — AiToolCompare",
    description: "Terms governing your use of AiToolCompare.",
    siteName: siteConfig.name,
  },
};

function getPageContent(slug: string): string {
  const filePath = path.join(process.cwd(), "content", "pages", `${slug}.mdx`);
  return fs.readFileSync(filePath, "utf-8");
}

export default function TermsPage() {
  const content = getPageContent("terms");

  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Use", href: "/terms" }]} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            How you may use this site and its content.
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
