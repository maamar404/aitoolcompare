import { NewsletterSignup } from "@/components/layout/NewsletterSignup";

export function NewsletterCta() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-border bg-bg-subtle py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg text-center">
          <h2
            id="newsletter-heading"
            className="text-3xl font-semibold tracking-tight text-text"
          >
            Get new reviews in your inbox
          </h2>
          <p className="mt-3 text-base text-text-muted">
            Stay updated on the latest AI tools for your profession. No vendor deals. No AI hype. Just honest assessments.
          </p>
          <div className="mt-8">
            <NewsletterSignup />
          </div>
          <p className="mt-3 text-xs text-text-subtle">No spam. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  );
}
