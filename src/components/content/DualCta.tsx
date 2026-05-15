import { getToolBySlug } from "@/lib/tools";
import { AffiliateCTA } from "./AffiliateCTA";

type Props = {
  toolA: string;
  toolB: string;
};

export function DualCta({ toolA, toolB }: Props) {
  const a = getToolBySlug(toolA);
  const b = getToolBySlug(toolB);

  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {[a, b].map((tool) => (
        <div
          key={tool.slug}
          className="flex flex-col items-center gap-3 rounded-xl border border-border bg-bg-subtle p-5 text-center"
        >
          <p className="text-base font-semibold text-text">{tool.name}</p>
          <p className="text-sm text-text-muted">{tool.verdict_short}</p>
          <AffiliateCTA
            slug={tool.affiliate_slug}
            href={tool.website_url}
            label={`Try ${tool.name}`}
            className="w-full justify-center"
          />
        </div>
      ))}
    </div>
  );
}
