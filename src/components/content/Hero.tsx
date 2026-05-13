import Image from "next/image";
import { getToolBySlug } from "@/lib/tools";
import { AffiliateCTA } from "./AffiliateCTA";

type Props = { toolSlug: string };

export function Hero({ toolSlug }: Props) {
  const tool = getToolBySlug(toolSlug);
  const stars = Math.round(tool.rating * 2) / 2;

  return (
    <div className="not-prose mb-10 flex flex-col gap-6 rounded-xl border border-border bg-bg-subtle p-6 md:flex-row md:items-start md:gap-8">
      <div className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-3 md:h-24 md:w-24">
        <Image
          src={tool.logo_url}
          alt={`${tool.name} logo`}
          width={80}
          height={80}
          className="h-auto max-h-16 w-auto max-w-[80px] object-contain"
          priority
        />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text md:text-4xl">
            {tool.name}
          </h1>
          <p className="mt-1 text-lg text-text-muted">{tool.tagline}</p>
        </div>

        <div className="flex items-center gap-2">
          <StarRating rating={stars} />
          <span className="text-sm font-semibold text-text">{tool.rating.toFixed(1)}</span>
          <span className="text-sm text-text-subtle">/ 5</span>
        </div>

        <p className="text-sm text-text-muted">{tool.verdict_short}</p>

        {tool.affiliate_slug && (
          <div className="mt-1">
            <AffiliateCTA slug={tool.affiliate_slug} label={`Try ${tool.name}`} />
          </div>
        )}
      </div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <svg
            key={star}
            className="h-4 w-4"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            {half ? (
              <>
                <defs>
                  <linearGradient id={`half-${star}`}>
                    <stop offset="50%" stopColor="var(--color-accent)" />
                    <stop offset="50%" stopColor="var(--color-bg-muted)" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 1l2.39 4.84 5.34.78-3.86 3.76.91 5.32L10 13.27 5.22 15.7l.91-5.32L2.27 6.62l5.34-.78z"
                  fill={`url(#half-${star})`}
                />
              </>
            ) : (
              <path
                d="M10 1l2.39 4.84 5.34.78-3.86 3.76.91 5.32L10 13.27 5.22 15.7l.91-5.32L2.27 6.62l5.34-.78z"
                fill={filled ? "var(--color-accent)" : "var(--color-bg-muted)"}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}
