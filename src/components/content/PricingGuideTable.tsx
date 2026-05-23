type Row = {
  range: string;
  recommendation: string;
  reason: string;
};

const rows: Row[] = [
  {
    range: "0–10 sessions/mo",
    recommendation: "Heidi Health free · Berries free (10/mo) · Scribeberry free (20/mo)",
    reason: "No cost at low volume",
  },
  {
    range: "11–30 sessions/mo",
    recommendation: "Blueprint ($0.99/session)",
    reason: "Pay-per-session beats any flat rate below ~30 sessions",
  },
  {
    range: "31–60 sessions/mo",
    recommendation: "AutoNotes Economy ($14/mo annually)",
    reason: "Flat rate cheaper than $0.99/session above ~30",
  },
  {
    range: "61–100 sessions/mo",
    recommendation: "AutoNotes First Class ($34/mo annually)",
    reason: "Unlimited notes with live recording",
  },
  {
    range: "100+ sessions/mo",
    recommendation: "AutoNotes or Mentalyc",
    reason: "Flat unlimited beats all per-session models",
  },
];

export function PricingGuideTable() {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border">
      <div className="bg-accent-bg px-4 py-3 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Pricing guide by session volume</p>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div key={row.range} className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[160px_1fr_auto] sm:gap-4 sm:items-center hover:bg-bg-subtle transition-colors duration-150">
            <span className="text-xs font-semibold text-text">{row.range}</span>
            <span className="text-sm text-text-muted">{row.recommendation}</span>
            <span className="text-xs text-text-subtle italic">{row.reason}</span>
          </div>
        ))}
      </div>
      <div className="bg-bg-subtle px-4 py-3 border-t border-border">
        <p className="text-xs text-text-subtle">EHR integration needs, note formats, and platform scope will shift the decision — use this as a starting framework only.</p>
      </div>
    </div>
  );
}
