import Link from "next/link";
import { getAllTools } from "@/lib/tools";

export function ComparisonToolTeaser() {
  const tools = getAllTools().slice(0, 6);

  return (
    <section
      aria-labelledby="comparison-tool-heading"
      className="border-y border-border bg-bg-subtle py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">

          {/* Left: copy */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              Free tool
            </p>
            <h2
              id="comparison-tool-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              Compare any two tools side-by-side
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              Pick two tools and get a full spec comparison — pricing, features, HIPAA status, and integrations — laid out so the differences are obvious at a glance.
            </p>
            <div className="mt-8">
              <Link
                href="/compare"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Open comparison tool →
              </Link>
            </div>
          </div>

          {/* Right: tool pill cloud */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-text-subtle">
              Tools you can compare
            </p>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t.slug}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-medium text-text-muted"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {t.name}
                </span>
              ))}
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm font-medium text-text-subtle">
                + more coming
              </span>
            </div>
            <p className="text-xs text-text-subtle">
              All comparisons are independently researched. No tool pays to be featured.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
