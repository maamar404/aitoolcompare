"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ToolSelector } from "./ToolSelector";
import type { CompareToolListItem } from "@/lib/compare";

type Props = {
  tools: CompareToolListItem[];
};

export function ComparisonPicker({ tools }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const slugA = searchParams.get("a") ?? null;
  const slugB = searchParams.get("b") ?? null;

  function pushParams(a: string | null, b: string | null) {
    const params = new URLSearchParams();
    if (a) params.set("a", a);
    if (b) params.set("b", b);
    const qs = params.toString();
    router.replace(qs ? `/compare?${qs}` : "/compare", { scroll: false });
  }

  function handleChangeA(slug: string) {
    pushParams(slug, slugB);
  }

  function handleChangeB(slug: string) {
    pushParams(slugA, slug);
  }

  function handleSwap() {
    if (slugA && slugB) pushParams(slugB, slugA);
  }

  function handleReset() {
    router.replace("/compare", { scroll: false });
  }

  const canSwap = Boolean(slugA && slugB);
  const canReset = Boolean(slugA ?? slugB);

  return (
    <div className="rounded-2xl border border-border bg-bg-subtle p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4">
        {/* Tool A */}
        <div className="flex-1 min-w-0">
          <ToolSelector
            label="Tool A"
            tools={tools}
            value={slugA}
            disabledSlug={slugB}
            onChange={handleChangeA}
          />
        </div>

        {/* Swap / VS */}
        <div className="flex shrink-0 items-center justify-center gap-2 sm:pb-[3px]">
          <button
            type="button"
            onClick={handleSwap}
            disabled={!canSwap}
            aria-label="Swap tools"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-text-subtle transition-colors duration-150 hover:bg-bg-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M2 5h12M2 5l3-3M2 5l3 3M14 11H2M14 11l-3-3M14 11l-3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <span className="text-xs font-semibold uppercase tracking-widest text-text-subtle">
            vs
          </span>
        </div>

        {/* Tool B */}
        <div className="flex-1 min-w-0">
          <ToolSelector
            label="Tool B"
            tools={tools}
            value={slugB}
            disabledSlug={slugA}
            onChange={handleChangeB}
          />
        </div>
      </div>

      {canReset && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="text-sm text-text-subtle transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
