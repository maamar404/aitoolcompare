import type { ReactNode } from "react";
import { getToolBySlug } from "@/lib/tools";

type Props = {
  toolSlug: string;
  children?: ReactNode;
};

export function VerdictBlock({ toolSlug, children }: Props) {
  const tool = getToolBySlug(toolSlug);

  return (
    <div className="not-prose my-8 rounded-lg border border-accent bg-accent-bg p-6">
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent">
        Our verdict
      </p>
      <p className="text-lg font-semibold leading-snug text-accent-text">
        {tool.verdict_short}
      </p>
      {children && (
        <div className="mt-3 text-sm leading-relaxed text-accent-text opacity-90">
          {children}
        </div>
      )}
      <div className="mt-4 flex items-center gap-2">
        <span className="text-2xl font-bold text-accent">{tool.rating.toFixed(1)}</span>
        <span className="text-sm text-accent-text">/ 5</span>
        <div className="ml-1 flex items-center gap-0.5" aria-label={`${tool.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} className="h-4 w-4" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M10 1l2.39 4.84 5.34.78-3.86 3.76.91 5.32L10 13.27 5.22 15.7l.91-5.32L2.27 6.62l5.34-.78z"
                fill={tool.rating >= s ? "var(--color-accent)" : "var(--color-bg-muted)"}
              />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
