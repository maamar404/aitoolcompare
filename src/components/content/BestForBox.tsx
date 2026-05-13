import { getToolBySlug } from "@/lib/tools";

type Props = { toolSlug: string };

export function BestForBox({ toolSlug }: Props) {
  const tool = getToolBySlug(toolSlug);

  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-border bg-bg-subtle p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text">
          Best for
        </h3>
        <ul className="space-y-2">
          {tool.best_for.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-border bg-bg-subtle p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text">
          Not for
        </h3>
        <ul className="space-y-2">
          {tool.not_for.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text">
              <svg className="mt-0.5 h-4 w-4 shrink-0 text-text-subtle" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
