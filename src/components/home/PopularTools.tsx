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
      className="border-t border-border bg-bg-subtle py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="max-w-lg">
            <h2
              id="popular-tools-heading"
              className="text-3xl font-semibold tracking-tight text-text"
            >
              Top-rated AI tools
            </h2>
            <p className="mt-2 text-base text-text-muted">
              Ranked by our editorial rating after hands-on testing.
            </p>
          </div>
          <Link
            href="/tools"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All tools →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div
              key={tool.slug}
              className="flex flex-col gap-4 rounded-xl border border-border bg-bg p-5"
            >
              {/* Header row */}
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-subtle p-1.5">
                  <Image
                    src={tool.logo_url}
                    alt={`${tool.name} logo`}
                    width={32}
                    height={32}
                    className="h-auto max-h-7 w-auto max-w-8 object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="truncate font-semibold text-text transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    >
                      {tool.name}
                    </Link>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-text-subtle">
                    <StarIcon />
                    {tool.rating.toFixed(1)} / 5
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
                {tool.verdict_short}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {tool.starting_price_usd !== null && (
                  <Chip>From ${tool.starting_price_usd}/mo</Chip>
                )}
                {tool.has_free_tier && <Chip>Free tier</Chip>}
                {tool.is_hipaa_compliant && <Chip>HIPAA ✓</Chip>}
              </div>

              <div className="mt-auto flex items-center gap-2">
                {tool.affiliate_slug && (
                  <AffiliateCTA
                    slug={tool.affiliate_slug}
                    label="Try it"
                    className="flex-1 justify-center py-2 text-xs"
                  />
                )}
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

function StarIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.5l1.84 3.73 4.11.6-2.98 2.9.71 4.1L8 10.77l-3.68 1.06.71-4.1L2.05 5.83l4.11-.6L8 1.5z" />
    </svg>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
      {children}
    </span>
  );
}
