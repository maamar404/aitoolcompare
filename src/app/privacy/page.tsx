import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { MDXRemote } from "next-mdx-remote/rsc";
import { buildCanonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { mdxComponents } from "@/components/content/MdxComponents";

const rows = [
  { data: "Email address (newsletter)", purpose: "Send new review notifications", retention: "Until you unsubscribe" },
  { data: "Contact form submissions", purpose: "Respond to your inquiry", retention: "12 months" },
  { data: "Affiliate click logs", purpose: "Internal revenue reporting", retention: "24 months" },
];

function DataTable() {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-subtle">
            <th className="px-4 py-3 text-left font-semibold text-text">Data</th>
            <th className="px-4 py-3 text-left font-semibold text-text">Purpose</th>
            <th className="px-4 py-3 text-left font-semibold text-text">Retention</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.data} className="border-t border-border">
              <td className="px-4 py-3 text-text-muted">{row.data}</td>
              <td className="px-4 py-3 text-text-muted">{row.purpose}</td>
              <td className="px-4 py-3 text-text-muted">{row.retention}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "AiToolCompare privacy policy. What data we collect, how we use it, and your rights under GDPR and CCPA.",
  alternates: { canonical: buildCanonicalUrl("/privacy") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/privacy"),
    title: "Privacy Policy — AiToolCompare",
    description: "What data AiToolCompare collects and your privacy rights.",
    siteName: siteConfig.name,
  },
};

function getPageContent(slug: string): string {
  const filePath = path.join(process.cwd(), "content", "pages", `${slug}.mdx`);
  return fs.readFileSync(filePath, "utf-8");
}

export default function PrivacyPage() {
  const content = getPageContent("privacy");

  return (
    <>
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy" }]} />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-text-muted">
            What we collect, why, and your rights.
          </p>
        </Container>
      </div>
      <Container className="py-12 md:py-14">
        <div className="mx-auto max-w-prose">
          <MDXRemote source={content} components={{ ...mdxComponents, DataTable }} />
        </div>
      </Container>
    </>
  );
}
