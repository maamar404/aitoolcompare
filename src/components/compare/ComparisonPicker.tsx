"use client";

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

  function handleReset() {
    router.replace("/compare", { scroll: false });
  }

  const canReset = Boolean(slugA ?? slugB);

  return (
    <div className="rounded-2xl border border-border bg-bg-subtle p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 sm:items-end">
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

        {/* VS divider */}
        <div className="flex shrink-0 items-center justify-center pb-3">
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
