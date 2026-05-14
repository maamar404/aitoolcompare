"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type NewsletterState } from "@/app/actions/newsletter";

const INITIAL_STATE: NewsletterState = { status: "idle" };

type Props = {
  /** Compact single-line layout for footer use; default is centered column layout. */
  compact?: boolean;
};

export function NewsletterSignup({ compact = false }: Props) {
  const [state, action, isPending] = useActionState(subscribeNewsletter, INITIAL_STATE);

  if (state.status === "success") {
    return (
      <div className={compact ? "py-1" : "rounded-xl border border-border bg-bg p-8 text-center"}>
        <p className={`font-semibold text-success ${compact ? "text-sm" : "text-lg"}`}>
          You&apos;re in.
        </p>
        {!compact && (
          <p className="mt-2 text-sm text-text-muted">
            We&apos;ll send you new reviews and comparisons as they publish. No spam. Unsubscribe any
            time.
          </p>
        )}
      </div>
    );
  }

  const errorMessage = state.status === "error" ? state.message : null;

  return (
    <form action={action} noValidate className={compact ? "flex flex-col gap-2" : "flex flex-col gap-3 sm:flex-row sm:items-start"}>
      <div className={compact ? "w-full" : "flex-1"}>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          disabled={isPending}
          className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50"
        />
        {errorMessage && (
          <p className="mt-1.5 text-xs text-error" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
