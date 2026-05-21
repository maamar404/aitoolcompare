import Link from "next/link";
import { getAllTools } from "@/lib/tools";

export function Hero() {
  const tools = getAllTools().sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-border bg-bg">
      {/* Subtle grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[48px_48px] opacity-40" aria-hidden="true" />
      {/* Accent glow top-left */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent opacity-[0.06] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* Left: copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-bg px-3 py-1 text-xs font-semibold text-accent-text mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Independent AI tool reviews
            </div>

            <h1
              id="hero-heading"
              className="text-5xl font-bold leading-[1.08] tracking-tight text-text md:text-6xl"
            >
              Find the right AI tool.{" "}
              <span className="text-accent">Not just the popular one.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-text-muted max-w-lg">
              In-depth, independent research on AI tools for professionals — therapists, real estate agents, teachers, and more. Know exactly what works, what doesn&apos;t, and what it costs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Browse AI tools →
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-strong hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Compare tools
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {[
                "No vendor sponsorships",
                "In-depth independent research",
                "Affiliate links disclosed",
              ].map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-sm text-text-subtle">
                  <CheckMark />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: top-rated tools preview */}
          <div className="hidden lg:block">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-subtle">
              Top rated this month
            </p>
            <div className="flex flex-col gap-3">
              {tools.map((tool, i) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-bg-subtle px-5 py-4 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <span className="text-2xl font-bold tabular-nums text-border-strong">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150 truncate">
                      {tool.name}
                    </p>
                    <p className="text-xs text-text-subtle truncate">{tool.tagline}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1 rounded-full bg-accent-bg px-2.5 py-1 text-xs font-bold text-accent-text">
                    <StarIcon />
                    {tool.rating.toFixed(1)}
                  </div>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-text-subtle">
              Ranked by editorial research across 5 dimensions.{" "}
              <Link href="/tools" className="text-accent hover:underline">
                See all tools →
              </Link>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <svg className="h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <path d="M5 8l2.5 2.5 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="h-3 w-3" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M6 1l1.24 2.5 2.76.4-2 1.95.47 2.75L6 7.25l-2.47 1.35.47-2.75-2-1.95 2.76-.4L6 1z" />
    </svg>
  );
}
