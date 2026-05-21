export function TrustBlock() {
  const stats = [
    { value: "6+", label: "Tools reviewed", sub: "across 3 professions" },
    { value: "5", label: "Rating dimensions", sub: "features, compliance, value, ease, support" },
    { value: "0", label: "Vendor-paid placements", sub: "ever, in any review" },
    { value: "100%", label: "Independent research", sub: "no brand deals influencing scores" },
  ];

  return (
    <section aria-label="Editorial standards" className="border-b border-border bg-bg-subtle">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ value, label, sub }, i) => (
            <div
              key={label}
              className={`flex flex-col gap-1 px-6 py-8 md:px-8 ${i !== 0 ? "border-l border-border" : ""} ${i >= 2 ? "border-t border-border md:border-t-0" : ""}`}
            >
              <dt className="text-3xl font-bold tracking-tight text-text">{value}</dt>
              <dd className="text-sm font-semibold text-text-muted">{label}</dd>
              <dd className="text-xs text-text-subtle leading-relaxed">{sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
