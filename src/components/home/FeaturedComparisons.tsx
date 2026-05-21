import Link from "next/link";
import { getAllMdx, type MdxResult } from "@/lib/mdx";

export function FeaturedComparisons() {
  let comparisons: MdxResult<"comparisons">[];
  try {
    comparisons = getAllMdx("comparisons").slice(0, 4);
  } catch {
    comparisons = [];
  }

  if (comparisons.length === 0) return null;

  return (
    <section aria-labelledby="comparisons-heading" className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between gap-4">
          <div className="max-w-lg">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              Head-to-head
            </p>
            <h2
              id="comparisons-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              Can&apos;t decide between two tools?
            </h2>
            <p className="mt-3 text-base text-text-muted">
              We researched both in depth so you don&apos;t have to guess.
            </p>
          </div>
          <Link
            href="/compare"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All comparisons →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {comparisons.map((comparison) => (
            <Link
              key={comparison.slug}
              href={`/compare/${comparison.slug}`}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-bg p-6 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-bold uppercase tracking-widest text-text-subtle">
                  vs
                </span>
              </div>
              <p className="text-lg font-bold text-text group-hover:text-accent transition-colors duration-150 leading-snug">
                {comparison.frontmatter.title}
              </p>
              {comparison.frontmatter.verdict_one_liner && (
                <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                  {comparison.frontmatter.verdict_one_liner}
                </p>
              )}
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-accent">
                Read comparison
                <svg className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
