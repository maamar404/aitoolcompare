"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/Container";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: Props) {
  useEffect(() => {
    console.error("[route-error]", error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-warning">
        Error
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-text md:text-5xl">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-md text-lg text-text-muted">
        An unexpected error occurred on this page. You can try again, or go
        back to the home page.
      </p>
      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Try again
        </button>
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Back to home
        </a>
      </div>
      {error.digest && (
        <p className="mt-6 text-xs text-text-subtle">
          Error ID: <code>{error.digest}</code>
        </p>
      )}
    </Container>
  );
}
