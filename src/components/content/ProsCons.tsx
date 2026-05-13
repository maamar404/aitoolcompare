import { getToolBySlug } from "@/lib/tools";

type Props = { toolSlug: string };

export function ProsCons({ toolSlug }: Props) {
  const tool = getToolBySlug(toolSlug);

  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-border bg-bg-subtle p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-success">
          <CheckIcon />
          Pros
        </h3>
        <ul className="space-y-2">
          {tool.pros.map((pro, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text">
              <CheckIcon className="mt-0.5 shrink-0 text-success" />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg border border-border bg-bg-subtle p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-error">
          <XIcon />
          Cons
        </h3>
        <ul className="space-y-2">
          {tool.cons.map((con, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text">
              <XIcon className="mt-0.5 shrink-0 text-error" />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`h-4 w-4 ${className ?? ""}`}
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
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`h-4 w-4 ${className ?? ""}`}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
