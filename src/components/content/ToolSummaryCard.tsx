import Image from "next/image";
import Link from "next/link";
import { getToolBySlug } from "@/lib/tools";

type Props = {
  slug: string;
  badge?: string;
  professionSlug?: string;
};

export function ToolSummaryCard({ slug, badge, professionSlug = "therapists" }: Props) {
  let tool;
  try {
    tool = getToolBySlug(slug);
  } catch {
    return null;
  }

  const reviewPath = `/for/${professionSlug}/${slug}-review`;

  const startingPrice =
    tool.starting_price_usd === 0
      ? "Free tier available"
      : tool.starting_price_usd !== null
        ? `From $${tool.starting_price_usd}/mo`
        : "Custom pricing";

  return (
    <div className="not-prose my-2 flex flex-col gap-4 rounded-xl border border-border bg-bg p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle">
      {/* Header row */}
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-subtle p-1.5">
          <Image
            src={tool.symbol_url ?? tool.logo_url}
            alt={`${tool.name} logo`}
            width={44}
            height={44}
            className="object-contain"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-bold text-text">{tool.name}</span>
            {badge && (
              <span className="rounded-full bg-accent-bg px-2.5 py-0.5 text-xs font-semibold text-accent-text">
                {badge}
              </span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-text-subtle">
            <span className="font-semibold text-text">{tool.rating.toFixed(1)}<span className="font-normal text-text-subtle"> / 5</span></span>
            <span aria-hidden="true">·</span>
            <span>{startingPrice}</span>
            {tool.is_soc2_compliant && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-success font-medium">SOC 2</span>
              </>
            )}
            {tool.has_free_tier && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-success font-medium">Free tier</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Verdict */}
      <p className="text-sm leading-relaxed text-text-muted">{tool.verdict_short}</p>

      {/* Best for */}
      {tool.best_for.length > 0 && (
        <ul className="space-y-1">
          {tool.best_for.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-text-muted">
              <span className="mt-0.5 text-accent shrink-0" aria-hidden="true">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-2 pt-1">
        <Link
          href={reviewPath}
          className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Read full review
        </Link>
        <a
          href={tool.website_url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="rounded-lg border border-border bg-bg-subtle px-4 py-2 text-xs font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Visit website →
        </a>
      </div>
    </div>
  );
}
