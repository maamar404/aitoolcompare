import Image from "next/image";
import Link from "next/link";
import { getAllTools } from "@/lib/tools";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";

export function PopularTools() {
  const tools = getAllTools()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  return (
    <section
      aria-labelledby="popular-tools-heading"
      className="border-t border-border bg-bg-subtle py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-lg">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              Editorial rankings
            </p>
            <h2
              id="popular-tools-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              Top-rated AI tools
            </h2>
            <p className="mt-3 text-base text-text-muted">
              Scored across 5 dimensions: features, compliance, ease of use, value, and support.
            </p>
          </div>
          <Link
            href="/tools"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, i) => (
            <div
              key={tool.slug}
              className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-bg p-5 transition-colors duration-150 hover:border-border-strong"
            >
              {/* Rank badge */}
              <div className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-bg-muted text-xs font-bold text-text-subtle">
                #{i + 1}
              </div>

              {/* Header */}
              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-subtle p-2">
                  <Image
                    src={tool.logo_url}
                    alt={`${tool.name} logo`}
                    width={32}
                    height={32}
                    className="h-auto max-h-7 w-auto max-w-7 object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="block truncate font-bold text-text transition-colors duration-150 group-hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  >
                    {tool.name}
                  </Link>
                  <div className="flex items-center gap-1 mt-0.5">
                    <RatingStars rating={tool.rating} />
                    <span className="text-xs font-semibold text-text-muted tabular-nums">
                      {tool.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
                {tool.verdict_short}
              </p>

              {/* Chips */}
              <div className="flex flex-wrap gap-1.5">
                {tool.starting_price_usd !== null ? (
                  <Chip>From ${tool.starting_price_usd}/mo</Chip>
                ) : (
                  <Chip>Custom pricing</Chip>
                )}
                {tool.has_free_tier && <Chip accent>Free tier</Chip>}
                {tool.is_hipaa_compliant && <Chip>HIPAA ✓</Chip>}
                {tool.is_ferpa_compliant && <Chip>FERPA ✓</Chip>}
              </div>

              {/* Actions */}
              <div className="mt-auto flex items-center gap-2 pt-1 border-t border-border">
                <AffiliateCTA
                  slug={tool.affiliate_slug}
                  href={tool.website_url}
                  label="Try it"
                  className="flex-1 justify-center py-2 text-xs"
                />
                <Link
                  href={`/tools/${tool.slug}`}
                  className="flex-1 rounded-lg border border-border bg-bg-subtle px-3 py-2 text-center text-xs font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
                >
                  View profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RatingStars({ rating }: { rating: number }) {
  const full = Math.floor(rating / 1);
  const pct = Math.round((rating % 1) * 100);
  return (
    <div className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i === Math.floor(rating) && pct > 0;
        return (
          <svg key={i} className="h-3 w-3" viewBox="0 0 12 12" aria-hidden="true">
            {partial ? (
              <>
                <defs>
                  <linearGradient id={`star-${full}-${i}`}>
                    <stop offset={`${pct}%`} stopColor="var(--color-accent)" />
                    <stop offset={`${pct}%`} stopColor="var(--color-border-strong)" />
                  </linearGradient>
                </defs>
                <path d="M6 1l1.24 2.5 2.76.4-2 1.95.47 2.75L6 7.25l-2.47 1.35.47-2.75-2-1.95 2.76-.4L6 1z" fill={`url(#star-${full}-${i})`} />
              </>
            ) : (
              <path
                d="M6 1l1.24 2.5 2.76.4-2 1.95.47 2.75L6 7.25l-2.47 1.35.47-2.75-2-1.95 2.76-.4L6 1z"
                fill={filled ? "var(--color-accent)" : "var(--color-border-strong)"}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}

function Chip({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
        accent
          ? "bg-accent-bg text-accent-text"
          : "bg-bg-muted text-text-muted"
      }`}
    >
      {children}
    </span>
  );
}
