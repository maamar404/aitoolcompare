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
    <section aria-labelledby="comparisons-heading" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="max-w-lg">
            <h2
              id="comparisons-heading"
              className="text-3xl font-semibold tracking-tight text-text"
            >
              Head-to-head comparisons
            </h2>
            <p className="mt-2 text-base text-text-muted">
              Can&apos;t decide between two tools? We researched both in depth.
            </p>
          </div>
          <Link
            href="/compare"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All comparisons →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {comparisons.map((comparison) => (
            <Link
              key={comparison.slug}
              href={`/compare/${comparison.slug}`}
              className="group flex flex-col gap-3 rounded-xl border border-border bg-bg-subtle p-6 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
                <span>vs</span>
              </div>
              <p className="text-lg font-semibold text-text group-hover:text-accent transition-colors duration-150 leading-snug">
                {comparison.frontmatter.title}
              </p>
              <p className="text-sm text-text-muted line-clamp-2">
                {comparison.frontmatter.verdict_one_liner}
              </p>
              <span className="mt-auto text-sm font-semibold text-accent">
                Read comparison →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
