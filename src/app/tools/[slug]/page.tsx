import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTools, getToolBySlug, getAlternatives } from "@/lib/tools";
import { getProfessionBySlug } from "@/data/professions";
import { getAllMdx } from "@/lib/mdx";
import { buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/layout/Container";
import type { Tool, PricingTier, Integration, RatingBreakdown } from "@/types";

type Params = { slug: string };

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams(): Params[] {
  return getAllTools().map((t) => ({ slug: t.slug }));
}

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  let tool: Tool;
  try {
    tool = getToolBySlug(slug);
  } catch {
    return {};
  }

  const title = `${tool.name} Review & Profile (2026)`;
  const description = tool.description_short;
  const canonical = buildCanonicalUrl(`/tools/${slug}`);
  const ogImage = buildOgImageUrl(
    `/api/og?title=${encodeURIComponent(title)}&type=tool`,
  );

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function ToolProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;

  let tool: Tool;
  try {
    tool = getToolBySlug(slug);
  } catch {
    notFound();
  }

  const alternatives = getAlternatives(slug, 3);

  // Reviews for this tool across all professions
  const reviews: { professionSlug: string; reviewSlug: string; professionName: string }[] = [];
  for (const professionId of tool.primary_profession_ids) {
    try {
      const profReviews = getAllMdx(`reviews/${professionId}`);
      const match = profReviews.find((r) => r.frontmatter.tool_slug === slug);
      if (match) {
        const prof = getProfessionBySlug(professionId);
        reviews.push({
          professionSlug: professionId,
          reviewSlug: match.frontmatter.slug,
          professionName: prof?.name_plural ?? professionId,
        });
      }
    } catch {
      // No reviews for this profession yet
    }
  }

  const canonical = `/tools/${slug}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Tools", href: "/tools" },
    { label: tool.name, href: canonical },
  ];

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    url: tool.website_url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: tool.description_short,
    image: `${siteConfig.url}${tool.logo_url}`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: tool.rating,
      bestRating: 5,
      worstRating: 1,
      reviewCount: 1,
    },
    ...(tool.starting_price_usd !== null && {
      offers: {
        "@type": "Offer",
        price: tool.starting_price_usd,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    }),
  };

  return (
    <>
      <JsonLd schema={softwareAppSchema} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-10 md:py-14">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-border bg-bg p-2">
              <Image
                src={tool.symbol_url ?? tool.logo_url}
                alt={`${tool.name} logo`}
                width={72}
                height={72}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
                  {tool.name}
                </h1>
                <RatingBadge rating={tool.rating} />
              </div>
              <p className="mt-2 text-lg text-text-muted">{tool.tagline}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <AffiliateCTA
                  slug={tool.affiliate_slug}
                  href={tool.website_url}
                  label={`Try ${tool.name}`}
                />
                <a
                  href={tool.website_url}
                  rel="noopener noreferrer nofollow"
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Visit website
                  <ExternalLinkIcon />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-12 md:py-16">
        <div className="space-y-14">

          {/* ── Rating breakdown ───────────────────────────────────────────── */}
          <section aria-labelledby="rating-breakdown-heading">
            <h2
              id="rating-breakdown-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              How we rated it
            </h2>
            <RatingBreakdownPanel ratings={tool.ratings} overall={tool.rating} />
          </section>

          {/* ── Key facts ──────────────────────────────────────────────────── */}
          <section aria-labelledby="key-facts-heading">
            <h2
              id="key-facts-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              Key facts
            </h2>
            <KeyFacts tool={tool} />
          </section>

          {/* ── Description ────────────────────────────────────────────────── */}
          <section aria-labelledby="about-heading">
            <h2
              id="about-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-4"
            >
              About {tool.name}
            </h2>
            <div className="prose prose-neutral max-w-prose text-base leading-relaxed text-text-muted">
              {tool.description_long.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          {/* ── Pricing ────────────────────────────────────────────────────── */}
          <section aria-labelledby="pricing-heading">
            <h2
              id="pricing-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              Pricing breakdown
            </h2>
            <FullPricingBreakdown tiers={tool.pricing_tiers} />
          </section>

          {/* ── Features ───────────────────────────────────────────────────── */}
          <section aria-labelledby="features-heading">
            <h2
              id="features-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              All features
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {tool.key_features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-lg border border-border bg-bg-subtle p-4"
                >
                  <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <p className="text-sm leading-relaxed text-text-muted">{feature}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Integrations ───────────────────────────────────────────────── */}
          {tool.integrations.length > 0 && (
            <section aria-labelledby="integrations-heading">
              <h2
                id="integrations-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-6"
              >
                Integrations
              </h2>
              <AllIntegrations integrations={tool.integrations} />
            </section>
          )}

          {/* ── Pros & cons ────────────────────────────────────────────────── */}
          <section aria-labelledby="pros-cons-heading">
            <h2
              id="pros-cons-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-6"
            >
              Pros and cons
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-bg-subtle p-6">
                <h3 className="mb-4 text-lg font-semibold text-success">What it does well</h3>
                <ul className="space-y-3">
                  {tool.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <span className="mt-0.5 shrink-0 text-success" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-bg-subtle p-6">
                <h3 className="mb-4 text-lg font-semibold text-text-muted">Limitations</h3>
                <ul className="space-y-3">
                  {tool.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <span className="mt-0.5 shrink-0 text-text-subtle" aria-hidden="true">
                        <MinusIcon />
                      </span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ── Reviews by profession ───────────────────────────────────────── */}
          {reviews.length > 0 && (
            <section aria-labelledby="reviews-heading">
              <h2
                id="reviews-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-6"
              >
                In-depth reviews
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r) => (
                  <Link
                    key={r.professionSlug}
                    href={`/for/${r.professionSlug}/${r.reviewSlug}`}
                    className="group flex flex-col gap-2 rounded-xl border border-border bg-bg-subtle p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-text-subtle">
                      {r.professionName}
                    </p>
                    <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150">
                      {tool.name} for {r.professionName}
                    </p>
                    <span className="text-sm font-medium text-accent">
                      Read full review →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── Alternatives ───────────────────────────────────────────────── */}
          {alternatives.length > 0 && (
            <section aria-labelledby="alternatives-heading">
              <h2
                id="alternatives-heading"
                className="text-3xl font-semibold tracking-tight text-text mb-6"
              >
                Alternatives to {tool.name}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {alternatives.map((alt) => (
                  <AlternativeCard key={alt.slug} tool={alt} />
                ))}
              </div>
            </section>
          )}

          {/* ── Verdict ────────────────────────────────────────────────────── */}
          <section aria-labelledby="verdict-heading">
            <h2
              id="verdict-heading"
              className="text-3xl font-semibold tracking-tight text-text mb-4"
            >
              The verdict
            </h2>
            <div className="rounded-xl border border-border bg-accent-bg p-6">
              <p className="text-base leading-relaxed text-accent-text">
                {tool.verdict_short}
              </p>
              <div className="mt-5">
                <AffiliateCTA
                  slug={tool.affiliate_slug}
                  href={tool.website_url}
                  label={`Try ${tool.name}`}
                />
              </div>
            </div>
          </section>

        </div>

        {/* ── Affiliate disclosure ─────────────────────────────────────── */}
        <div className="mt-16">
          <AffiliateDisclosure />
        </div>
      </Container>
    </>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent-bg px-3 py-1 text-sm font-semibold text-accent-text">
      <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 1.5l1.84 3.73 4.11.6-2.98 2.9.71 4.1L8 10.77l-3.68 1.06.71-4.1L2.05 5.83l4.11-.6L8 1.5z" />
      </svg>
      {rating.toFixed(1)} / 5
    </span>
  );
}

function RatingBreakdownPanel({ ratings, overall }: { ratings: RatingBreakdown; overall: number }) {
  const dimensions: { label: string; key: keyof RatingBreakdown; description: string }[] = [
    { label: "Features & depth", key: "feature_depth", description: "Breadth and quality of capabilities" },
    { label: "Compliance & security", key: "compliance_security", description: "Data handling, certifications, privacy posture" },
    { label: "Ease of use", key: "ease_of_use", description: "How intuitive and frictionless the tool is" },
    { label: "Value for money", key: "value_for_money", description: "Pricing vs. what you get" },
    { label: "Support & reliability", key: "support_reliability", description: "Uptime, support quality, vendor responsiveness" },
  ];

  return (
    <div className="rounded-xl border border-border bg-bg-subtle p-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="text-center">
          <p className="text-4xl font-bold text-text">{overall.toFixed(1)}</p>
          <p className="text-xs text-text-subtle mt-0.5">out of 5</p>
        </div>
        <div className="h-12 w-px bg-border" aria-hidden="true" />
        <p className="text-sm text-text-muted leading-relaxed max-w-xs">
          Weighted score: features &amp; compliance (25% each), ease of use &amp; value (20% each), support (10%).
        </p>
      </div>
      <ul className="space-y-4">
        {dimensions.map(({ label, key, description }) => {
          const score = ratings[key];
          const pct = Math.round((score / 5) * 100);
          return (
            <li key={key}>
              <div className="mb-1.5 flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-text">{label}</span>
                  <span className="ml-2 text-xs text-text-subtle">{description}</span>
                </div>
                <span className="text-sm font-bold text-text tabular-nums">{score.toFixed(1)}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-bg-muted" role="progressbar" aria-valuenow={score} aria-valuemin={0} aria-valuemax={5} aria-label={label}>
                <div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function KeyFacts({ tool }: { tool: Tool }) {
  const facts: { label: string; value: string | null }[] = [
    {
      label: "Starting price",
      value:
        tool.starting_price_usd !== null
          ? `$${tool.starting_price_usd}/month`
          : "Custom pricing",
    },
    {
      label: "Pricing model",
      value:
        tool.pricing_model === "per-user"
          ? "Per user"
          : tool.pricing_model === "usage-based"
            ? "Usage-based"
            : tool.pricing_model === "flat"
              ? "Flat rate"
              : tool.pricing_model === "tiered"
                ? "Tiered"
                : "Custom",
    },
    {
      label: "Free tier",
      value: tool.has_free_tier ? "Yes" : "No",
    },
    {
      label: "Free trial",
      value: tool.has_free_trial
        ? tool.trial_days
          ? `${tool.trial_days} days`
          : "Yes"
        : "No",
    },
    ...(tool.is_hipaa_compliant || tool.primary_profession_ids.includes("therapists")
      ? [{ label: "HIPAA compliant", value: tool.is_hipaa_compliant ? "Yes — BAA available" : "No" }]
      : []),
    ...(tool.is_soc2_compliant !== undefined && (tool.is_soc2_compliant || tool.primary_profession_ids.includes("therapists"))
      ? [{ label: "SOC 2", value: tool.is_soc2_compliant ? "Type II certified" : "No" }]
      : []),
    ...(tool.is_ferpa_compliant !== undefined && (tool.is_ferpa_compliant || tool.primary_profession_ids.includes("teachers"))
      ? [{ label: "FERPA compliant", value: tool.is_ferpa_compliant ? "Yes" : "No" }]
      : []),
    {
      label: "Trains on user data",
      value: tool.trains_on_user_data ? "Yes" : "No",
    },
    ...(tool.launched_year !== undefined
      ? [{ label: "Launched", value: String(tool.launched_year) }]
      : tool.founded_year !== undefined
        ? [{ label: "Founded", value: String(tool.founded_year) }]
        : []),
    ...(tool.user_count !== undefined
      ? [{ label: "Users", value: tool.user_count }]
      : []),
    ...(tool.platforms !== undefined && tool.platforms.length > 0
      ? [{ label: "Platforms", value: tool.platforms.map((p) => p === "chrome-extension" ? "Chrome ext." : p.charAt(0).toUpperCase() + p.slice(1)).join(", ") }]
      : []),
    ...(tool.hq_location !== undefined
      ? [{ label: "HQ", value: tool.hq_location }]
      : []),
    {
      label: "Last updated",
      value: new Date(tool.last_data_updated_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
      }),
    },
  ];

  return (
    <dl className="grid grid-cols-1 gap-px rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 overflow-hidden">
      {facts.map(({ label, value }) => (
        <div key={label} className="bg-bg-subtle px-5 py-4">
          <dt className="text-xs font-semibold uppercase tracking-widest text-text-subtle">
            {label}
          </dt>
          <dd className="mt-1 text-sm font-semibold text-text">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FullPricingBreakdown({ tiers }: { tiers: PricingTier[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`relative flex flex-col gap-4 rounded-xl border p-5 ${
            tier.is_recommended
              ? "border-accent bg-accent-bg pt-9"
              : "border-border bg-bg-subtle"
          }`}
        >
          {tier.is_recommended && (
            <span className="absolute top-0 left-0 w-full flex items-center justify-center rounded-t-xl bg-accent py-1.5 text-xs font-semibold text-white">
              Recommended
            </span>
          )}
          <div>
            <h3
              className={`text-base font-semibold ${
                tier.is_recommended ? "text-accent-text" : "text-text"
              }`}
            >
              {tier.name}
            </h3>
            <p className="mt-1 text-2xl font-bold text-text">
              {tier.monthly_usd === null
                ? "Custom"
                : tier.monthly_usd === 0
                  ? "Free"
                  : `$${tier.monthly_usd}`}
              {tier.monthly_usd !== null && tier.monthly_usd > 0 && (
                <span className="text-sm font-normal text-text-muted">/mo</span>
              )}
            </p>
            {tier.annual_usd !== undefined && tier.annual_usd !== null && (
              <p className="text-xs text-text-subtle">
                ${tier.annual_usd}/mo billed annually
              </p>
            )}
            {tier.per_unit_label && (
              <p className="text-xs text-text-subtle">{tier.per_unit_label}</p>
            )}
          </div>
          <ul className="space-y-2">
            {tier.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-text-muted">
                <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
                  <CheckIcon />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function AllIntegrations({ integrations }: { integrations: Integration[] }) {
  const typeLabel: Record<Integration["type"], string> = {
    native: "Native",
    zapier: "Zapier",
    api: "API",
    webhook: "Webhook",
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-100 text-sm">
        <thead className="bg-bg-subtle">
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left font-semibold text-text">Integration</th>
            <th className="px-4 py-3 text-left font-semibold text-text">Type</th>
            <th className="px-4 py-3 text-left font-semibold text-text">Notes</th>
          </tr>
        </thead>
        <tbody>
          {integrations.map((integration) => (
            <tr
              key={integration.name}
              className="border-b border-border last:border-0 hover:bg-bg-subtle transition-colors duration-150"
            >
              <td className="px-4 py-3 font-medium text-text">{integration.name}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
                  {typeLabel[integration.type]}
                </span>
              </td>
              <td className="px-4 py-3 text-text-muted">{integration.notes ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AlternativeCard({ tool }: { tool: Tool }) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-bg-subtle p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
          <Image
            src={tool.symbol_url ?? tool.logo_url}
            alt={`${tool.name} logo`}
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-text">{tool.name}</p>
          <p className="text-xs text-text-subtle">{tool.rating.toFixed(1)} / 5</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
        {tool.verdict_short}
      </p>
      <Link
        href={`/tools/${tool.slug}`}
        className="rounded-lg border border-border bg-bg px-3 py-2 text-center text-xs font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
      >
        View profile
      </Link>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8l3.5 3.5 6.5-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 8h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3M10 2h4m0 0v4m0-4L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
