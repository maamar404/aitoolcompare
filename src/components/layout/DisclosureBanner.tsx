"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SESSION_KEY = "disclosure-dismissed";

export function DisclosureBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem(SESSION_KEY)) {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="w-full border-b border-border bg-accent-bg px-4 py-2.5"
    >
      <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4">
        <p className="text-xs text-accent-text">
          <span className="font-semibold">Disclosure:</span> We currently have no affiliate programs or sponsored content. Some links may become affiliate links in the future — we will always label them clearly and our editorial conclusions will remain independent.{" "}
          <Link
            href="/disclosure"
            className="underline underline-offset-2 transition-colors duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            Learn more
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss disclosure banner"
          className="shrink-0 rounded p-0.5 text-accent-text transition-colors duration-150 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
