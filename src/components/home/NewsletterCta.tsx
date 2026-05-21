import { NewsletterSignup } from "@/components/layout/NewsletterSignup";

export function NewsletterCta() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-subtle px-8 py-12 md:px-12 md:py-16">
          {/* Decorative accent glow */}
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-accent opacity-[0.07] blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto max-w-xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              Stay current
            </p>
            <h2
              id="newsletter-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              New reviews, straight to your inbox
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              We publish 2–4 in-depth reviews a month. No vendor deals. No AI hype. Just honest assessments of tools worth your time.
            </p>
            <div className="mt-8">
              <NewsletterSignup />
            </div>
            <p className="mt-4 text-xs text-text-subtle">No spam. Unsubscribe any time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
