import { getToolBySlug } from "@/lib/tools";

type Props = {
  tool: "a" | "b";
  toolSlug: string;
  bullets: string[];
};

export function PickWhenBlock({ tool, toolSlug, bullets }: Props) {
  const toolData = getToolBySlug(toolSlug);
  const accentClass = tool === "a" ? "border-accent bg-accent-bg" : "border-border-strong bg-bg-subtle";
  const labelClass = tool === "a" ? "text-accent" : "text-text-muted";

  return (
    <div className={`not-prose my-6 rounded-lg border-l-4 px-5 py-4 ${accentClass}`}>
      <p className={`mb-3 text-xs font-semibold uppercase tracking-widest ${labelClass}`}>
        Pick {toolData.name} when…
      </p>
      <ul className="space-y-2">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-text">
            <svg
              className={`mt-0.5 h-4 w-4 shrink-0 ${tool === "a" ? "text-accent" : "text-text-muted"}`}
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8l3.5 3.5L13 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}
