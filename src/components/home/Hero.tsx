import Link from "next/link";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-border bg-bg">
      {/* Subtle line grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[48px_48px] opacity-40" aria-hidden="true" />
      {/* Accent glow top-left */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent opacity-[0.06] blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
              Independent AI tool reviews
            </p>
            {/* LCP element: text, no image — renders immediately */}
            <h1 id="hero-heading" className="text-5xl font-bold leading-[1.1] tracking-tight text-text md:text-6xl">
              Find the right AI tool.{" "}
              <span className="text-accent">Not just the popular one.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-muted md:text-xl">
              Independent, in-depth research on AI tools for professionals — therapists, real estate agents, teachers, and more — so you know exactly what works, what doesn&apos;t, and what it costs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Browse AI tools →
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Compare tools side-by-side
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-text-subtle">
              <span className="flex items-center gap-1.5">
                <CheckMark />
                Honest, independent reviews
              </span>
              <span className="flex items-center gap-1.5">
                <CheckMark />
                Real pros, cons &amp; pricing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckMark />
                Built for your profession
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckMark() {
  return (
    <svg className="h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
