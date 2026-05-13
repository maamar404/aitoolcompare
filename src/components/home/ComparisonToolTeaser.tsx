import Link from "next/link";
import { getAllTools } from "@/lib/tools";

export function ComparisonToolTeaser() {
  const tools = getAllTools().slice(0, 4);

  return (
    <section
      aria-labelledby="comparison-tool-heading"
      className="border-y border-border bg-accent-bg py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="comparison-tool-heading"
            className="text-3xl font-semibold tracking-tight text-accent-text"
          >
            Compare any two tools side-by-side
          </h2>
          <p className="mt-3 text-base leading-relaxed text-accent-text/80">
            Pick two tools and get a full spec comparison — pricing, features,
            HIPAA status, and integrations — in one view.
          </p>

          {/* Preview of tool names to hint at the picker */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {tools.map((t) => (
              <span
                key={t.slug}
                className="rounded-full border border-accent/30 bg-bg px-3 py-1 text-xs font-medium text-accent-text"
              >
                {t.name}
              </span>
            ))}
            <span className="rounded-full border border-accent/30 bg-bg px-3 py-1 text-xs font-medium text-accent-text">
              + more
            </span>
          </div>

          <div className="mt-8">
            <Link
              href="/compare"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Open comparison tool →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
