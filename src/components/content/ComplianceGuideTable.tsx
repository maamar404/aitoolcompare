type Row = {
  requirement: string;
  tools: string;
  level: "all" | "some" | "one";
};

const rows: Row[] = [
  {
    requirement: "HIPAA BAA",
    tools: "All reviewed tools",
    level: "all",
  },
  {
    requirement: "SOC 2 Type II",
    tools: "Mentalyc, Blueprint, Heidi Health, Freed AI, Scribeberry, Eleos Health",
    level: "some",
  },
  {
    requirement: "HITRUST",
    tools: "Eleos Health only",
    level: "one",
  },
  {
    requirement: "PIPEDA (Canada)",
    tools: "Scribeberry, Supanote AI, Berries, AutoNotes",
    level: "some",
  },
  {
    requirement: "Epic integration",
    tools: "Scribeberry, DeepCura, Heidi Health (enterprise tier)",
    level: "some",
  },
];

const levelBadge: Record<Row["level"], { label: string; className: string }> = {
  all: { label: "All tools", className: "bg-accent-bg text-accent-text" },
  some: { label: "Select tools", className: "bg-bg-muted text-text-muted" },
  one: { label: "One tool", className: "bg-bg-muted text-text-subtle" },
};

export function ComplianceGuideTable() {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border">
      <div className="bg-accent-bg px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Compliance requirements at a glance</p>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => {
          const badge = levelBadge[row.level];
          return (
            <div key={row.requirement} className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 hover:bg-bg-subtle transition-colors duration-150">
              <div className="flex items-center gap-2 sm:w-40 shrink-0">
                <span className="text-sm font-semibold text-text">{row.requirement}</span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${badge.className}`}>
                  {badge.label}
                </span>
              </div>
              <span className="text-sm text-text-muted">{row.tools}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
