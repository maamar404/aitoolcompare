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
  title: "About",
  description:
    "Who runs AiToolCompare, how we test AI tools, how we earn money, and why you can trust our ratings.",
  alternates: { canonical: buildCanonicalUrl("/about") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/about"),
    title: "About — AiToolCompare",
    description: "Who runs AiToolCompare and how we test AI tools.",
    siteName: siteConfig.name,
  },
};

function getPageContent(slug: string): string {
  const filePath = path.join(process.cwd(), "content", "pages", `${slug}.mdx`);
  return fs.readFileSync(filePath, "utf-8");
}

export default function AboutPage() {
  const content = getPageContent("about");

  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            About AiToolCompare
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            Independent AI tool reviews. We test the tools. We don&apos;t sell them.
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
