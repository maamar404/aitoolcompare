import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildCanonicalUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { getAllTools } from "@/lib/tools";
import { getPublishedProfessions } from "@/data/professions";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About Toolentra — Independent AI Tool Reviews",
  description:
    "Who runs Toolentra, how we research AI tools, and why you can trust our ratings. No vendor sponsorships. No paid placements.",
  alternates: { canonical: buildCanonicalUrl("/about") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/about"),
    title: "About Toolentra",
    description: "Independent AI tool reviews. We research every tool in depth. We don't sell them.",
    siteName: siteConfig.name,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/toolentra-logo.svg`,
  description: "Independent AI tool review publication for professionals.",
};

const HOW_WE_RATE = [
  {
    number: "01",
    title: "Core functionality",
    description: "Does it do the primary job well — consistently, without workarounds?",
  },
  {
    number: "02",
    title: "Reliability",
    description: "Does it work consistently with acceptable error rates and uptime?",
  },
  {
    number: "03",
    title: "Value for money",
    description: "Is the pricing justified by the capability and support delivered?",
  },
  {
    number: "04",
    title: "Compliance & security",
    description: "Does it meet the regulatory requirements of the target profession?",
  },
  {
    number: "05",
    title: "Support",
    description: "Does the vendor respond usefully and quickly when things break?",
  },
];

const PRINCIPLES = [
  {
    title: "No vendor influence",
    description:
      "We never allow tool vendors to review, edit, or approve our copy before publication.",
  },
  {
    title: "Honest cons",
    description:
      "Every tool has real limitations. We name them specifically — no filler criticism like \"could have more features.\"",
  },
  {
    title: "Data-backed ratings",
    description:
      "Ratings are computed from five scored dimensions, not gut feel. The formula is public.",
  },
  {
    title: "Quarterly updates",
    description:
      "Pricing and features change. We review every tool at minimum quarterly and update the date on the page.",
  },
];

export default function AboutPage() {
  const toolCount = getAllTools().length;
  const professionCount = getPublishedProfessions().length;

  return (
    <>
      <JsonLd schema={organizationSchema} />

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
          <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-center md:gap-16">
            <div className="flex-1 min-w-0">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
                About us
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
                Independent reviews.<br />
                <span className="text-accent">No agenda.</span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-text-muted max-w-xl">
                Toolentra is an independent AI tool review publication. We research every tool
                in depth — reading documentation, testing features, and verifying compliance
                claims. We don&apos;t sell tools. We evaluate them.
              </p>
              {/* Stats row */}
              <div className="mt-8 flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl font-bold text-text">{toolCount}</p>
                  <p className="mt-0.5 text-sm text-text-muted">Tools reviewed</p>
                </div>
                <div className="w-px bg-border" aria-hidden="true" />
                <div>
                  <p className="text-3xl font-bold text-text">{professionCount}</p>
                  <p className="mt-0.5 text-sm text-text-muted">Professions covered</p>
                </div>
                <div className="w-px bg-border" aria-hidden="true" />
                <div>
                  <p className="text-3xl font-bold text-text">100%</p>
                  <p className="mt-0.5 text-sm text-text-muted">Independent</p>
                </div>
              </div>
            </div>

            {/* Image — swap src when you have a real photo */}
            <div className="w-full overflow-hidden md:w-120 lg:w-140">
              <Image
                src="/images/about/about-hero.webp"
                alt="The Toolentra team researching AI tools"
                width={1200}
                height={1000}
                className="w-full object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-16 md:py-20">
        <div className="space-y-20">

          {/* ── What we do ──────────────────────────────────────────────────── */}
          <section aria-labelledby="what-we-do-heading">
            <h2 id="what-we-do-heading" className="text-3xl font-semibold tracking-tight text-text mb-6">
              What we actually do
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-bg-subtle p-6">
                <p className="text-sm leading-relaxed text-text-muted">
                  We research every tool we cover in depth — reading official documentation,
                  pricing pages, compliance certifications, and independent user reports. We
                  never rely on vendor marketing copy.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-bg-subtle p-6">
                <p className="text-sm leading-relaxed text-text-muted">
                  Each profession gets profession-specific evaluation. A therapy documentation
                  tool is assessed for HIPAA compliance and EHR integration. A real estate CRM
                  is assessed for MLS integration and lead workflow. General AI benchmarks
                  don&apos;t apply here.
                </p>
              </div>
            </div>
          </section>

          {/* ── How we rate ─────────────────────────────────────────────────── */}
          <section aria-labelledby="how-we-rate-heading">
            <h2 id="how-we-rate-heading" className="text-3xl font-semibold tracking-tight text-text mb-2">
              How ratings work
            </h2>
            <p className="mb-8 text-base text-text-muted">
              Every tool is scored across five dimensions. The overall rating is a weighted
              average — no gut-feel rounding. No tool earns a 5.0.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {HOW_WE_RATE.map((item) => (
                <div key={item.number} className="rounded-xl border border-border bg-bg-subtle p-5">
                  <p className="text-2xl font-bold text-accent opacity-40">{item.number}</p>
                  <p className="mt-3 text-sm font-semibold text-text">{item.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Editorial principles ─────────────────────────────────────────── */}
          <section aria-labelledby="principles-heading">
            <h2 id="principles-heading" className="text-3xl font-semibold tracking-tight text-text mb-8">
              Our editorial principles
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="flex gap-4 rounded-xl border border-border bg-bg-subtle p-6">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-bg">
                    <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8l3.5 3.5 6.5-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-muted">{p.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Monetisation ────────────────────────────────────────────────── */}
          <section aria-labelledby="money-heading">
            <h2 id="money-heading" className="text-3xl font-semibold tracking-tight text-text mb-4">
              How we earn money
            </h2>
            <div className="rounded-xl border border-accent bg-accent-bg p-6 md:p-8">
              <p className="text-base leading-relaxed text-accent-text">
                Toolentra is currently fully independent with no affiliate programs or
                sponsored content. We plan to introduce affiliate partnerships in the future —
                when we do, every commercial relationship will be disclosed on the relevant
                page before it goes live. We will never allow sponsors to influence our ratings
                or editorial conclusions.
              </p>
            </div>
          </section>

          {/* ── Update policy ───────────────────────────────────────────────── */}
          <section aria-labelledby="updates-heading">
            <h2 id="updates-heading" className="text-3xl font-semibold tracking-tight text-text mb-4">
              Update policy
            </h2>
            <p className="text-base leading-relaxed text-text-muted max-w-prose">
              Tool data is reviewed quarterly at minimum. When pricing or features change
              meaningfully, we update the page and the <em>last updated</em> date visible
              on every review. If a tool we reviewed significantly deteriorates, we revise the
              rating downward and explain why.
            </p>
          </section>

          {/* ── CTA ─────────────────────────────────────────────────────────── */}
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-bg-subtle py-12 px-6 text-center">
            <p className="text-xl font-semibold text-text">Have a question or spotted an error?</p>
            <p className="text-sm text-text-muted">
              If you disagree with a rating or believe we missed something material, we want to hear it.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Contact us
            </Link>
          </div>

        </div>
      </Container>
    </>
  );
}
