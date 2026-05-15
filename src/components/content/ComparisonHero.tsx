"use client";

import Image from "next/image";
import { getToolBySlug } from "@/lib/tools";
import { AffiliateCTA } from "./AffiliateCTA";

type Props = {
  toolA: string;
  toolB: string;
  verdictOneLiner: string;
};

export function ComparisonHero({ toolA, toolB, verdictOneLiner }: Props) {
  const a = getToolBySlug(toolA);
  const b = getToolBySlug(toolB);

  const ToolCard = ({
    tool,
    side,
  }: {
    tool: ReturnType<typeof getToolBySlug>;
    side: "a" | "b";
  }) => (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-bg-subtle p-5 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-bg p-2">
        <Image
          src={tool.logo_url}
          alt={`${tool.name} logo`}
          width={48}
          height={48}
          className="h-auto max-h-12 w-auto max-w-12 object-contain"
          priority={side === "a"}
        />
      </div>
      <div>
        <p className="text-lg font-bold text-text">{tool.name}</p>
        <p className="mt-0.5 text-sm text-text-muted">{tool.tagline}</p>
      </div>
      <div className="flex items-center gap-1 text-sm">
        <span className="font-semibold text-text">{tool.rating.toFixed(1)}</span>
        <span className="text-text-subtle">/ 5</span>
      </div>
      {tool.affiliate_slug && (
        <AffiliateCTA
          slug={tool.affiliate_slug}
          label={`Try ${tool.name}`}
          className="w-full justify-center"
        />
      )}
    </div>
  );

  return (
    <div className="not-prose mb-10 px-4 sm:px-6 lg:px-8">
      {/* Mobile: stacked with "vs" divider between cards */}
      <div className="flex flex-col gap-3 md:hidden">
        <ToolCard tool={a} side="a" />
        <div className="flex items-center justify-center">
          <span className="rounded-full border border-border bg-bg px-4 py-1 text-sm font-bold text-text-muted">
            vs
          </span>
        </div>
        <ToolCard tool={b} side="b" />
      </div>

      {/* Desktop: side-by-side with "vs" badge overlaid in the center gap */}
      <div className="relative hidden md:grid md:grid-cols-2 md:gap-6">
        <ToolCard tool={a} side="a" />
        <ToolCard tool={b} side="b" />
        {/* vs badge centered over the gap */}
        <div className="absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center">
          <span className="z-10 rounded-full border border-border bg-bg px-3 py-1 text-xs font-bold text-text-muted shadow-sm">
            vs
          </span>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-accent bg-accent-bg px-5 py-3 text-center">
        <p className="text-sm font-medium text-accent-text">{verdictOneLiner}</p>
      </div>
    </div>
  );
}
