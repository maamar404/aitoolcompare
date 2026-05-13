"use client";

import { useState } from "react";

export function NewsletterCta() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage("Could not connect. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-border bg-bg-subtle py-16 md:py-20"
    >
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg text-center">
          {status === "success" ? (
            <div className="rounded-xl border border-border bg-bg p-8">
              <p className="text-lg font-semibold text-success">You&apos;re in.</p>
              <p className="mt-2 text-sm text-text-muted">
                We&apos;ll send you new reviews and comparisons as they publish. No
                spam. Unsubscribe any time.
              </p>
            </div>
          ) : (
            <>
              <h2
                id="newsletter-heading"
                className="text-3xl font-semibold tracking-tight text-text"
              >
                Get new reviews in your inbox
              </h2>
              <p className="mt-3 text-base text-text-muted">
                We publish 2–4 new reviews a month. No vendor deals. No AI
                hype. Just honest assessments.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
                noValidate
              >
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="w-full rounded-lg border border-border bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50"
                  />
                  {status === "error" && errorMessage && (
                    <p className="mt-1.5 text-xs text-error" role="alert">
                      {errorMessage}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-disabled={status === "loading"}
                  className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
              <p className="mt-3 text-xs text-text-subtle">
                No spam. Unsubscribe at any time.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
