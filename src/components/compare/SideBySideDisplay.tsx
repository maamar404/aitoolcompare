import Image from "next/image";
import Link from "next/link";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import { MobileTabsView } from "./MobileTabsView";
import type { Tool } from "@/types";

type Props = {
  toolA: Tool;
  toolB: Tool;
};

function formatPrice(tool: Tool): string {
  if (tool.has_free_tier) return "Free tier available";
  if (tool.starting_price_usd === null) return "Custom pricing";
  if (tool.starting_price_usd === 0) return "Free";
  return `From $${tool.starting_price_usd}/mo`;
}

type RowData = {
  label: string;
  a: React.ReactNode;
  b: React.ReactNode;
};

function yesNo(val: boolean | undefined): React.ReactNode {
  if (val === undefined) return <span className="text-text-subtle">—</span>;
  return val ? (
    <span className="inline-flex items-center gap-1 text-success font-medium">
      <CheckIcon /> Yes
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-text-subtle">
      <XIcon /> No
    </span>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function buildRows(toolA: Tool, toolB: Tool): RowData[] {
  return [
    {
      label: "Starting price",
      a: formatPrice(toolA),
      b: formatPrice(toolB),
    },
    {
      label: "Free trial",
      a: yesNo(toolA.has_free_trial),
      b: yesNo(toolB.has_free_trial),
    },
    {
      label: "Trial length",
      a: toolA.trial_days ? `${toolA.trial_days} days` : <span className="text-text-subtle">—</span>,
      b: toolB.trial_days ? `${toolB.trial_days} days` : <span className="text-text-subtle">—</span>,
    },
    {
      label: "HIPAA compliant",
      a: yesNo(toolA.is_hipaa_compliant),
      b: yesNo(toolB.is_hipaa_compliant),
    },
    {
      label: "BAA available",
      a: yesNo(toolA.hipaa_baa_available),
      b: yesNo(toolB.hipaa_baa_available),
    },
    {
      label: "SOC 2",
      a: yesNo(toolA.is_soc2_compliant),
      b: yesNo(toolB.is_soc2_compliant),
    },
    {
      label: "Trains on your data",
      a: yesNo(toolA.trains_on_user_data),
      b: yesNo(toolB.trains_on_user_data),
    },
    {
      label: "Pricing model",
      a: toolA.pricing_model,
      b: toolB.pricing_model,
    },
    {
      label: "Rating",
      a: `${toolA.rating} / 5`,
      b: `${toolB.rating} / 5`,
    },
  ];
}

// ── ToolColumn — used in both desktop and mobile views ────────────────────────

export function ToolColumn({ tool }: { tool: Tool }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-bg p-1">
          <Image
            src={tool.logo_url}
            alt=""
            width={32}
            height={32}
            className="h-auto max-h-8 w-auto max-w-[32px] object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-text">{tool.name}</p>
          <p className="truncate text-sm text-text-subtle">{tool.tagline}</p>
        </div>
      </div>

      {/* Verdict */}
      <p className="rounded-xl border border-border bg-bg-subtle p-4 text-sm leading-relaxed text-text-muted">
        {tool.verdict_short}
      </p>

      {/* Pros */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-success">
          Pros
        </p>
        <ul className="space-y-1.5">
          {tool.pros.map((pro) => (
            <li key={pro} className="flex items-start gap-2 text-sm text-text-muted">
              <CheckIcon />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cons */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
          Cons
        </p>
        <ul className="space-y-1.5">
          {tool.cons.map((con) => (
            <li key={con} className="flex items-start gap-2 text-sm text-text-muted">
              <XIcon />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Best for */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">
          Best for
        </p>
        <ul className="space-y-1 text-sm text-text-muted">
          {tool.best_for.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="flex flex-col gap-2 pt-2">
        {tool.affiliate_slug && (
          <AffiliateCTA slug={tool.affiliate_slug} label={`Try ${tool.name}`} className="w-full justify-center" />
        )}
        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-bg px-4 py-2.5 text-sm font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          Full profile
        </Link>
      </div>
    </div>
  );
}

// ── SpecRow ───────────────────────────────────────────────────────────────────

function SpecRow({ label, a, b }: RowData) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] divide-x divide-border border-t border-border">
      <div className="col-span-2 border-b border-border bg-bg-subtle px-4 py-2 text-xs font-semibold uppercase tracking-widest text-text-subtle md:hidden">
        {label}
      </div>
      <div className="px-4 py-3 text-sm text-text-muted">{a}</div>
      <div className="px-4 py-3 text-sm text-text-muted">{b}</div>
    </div>
  );
}

// ── SideBySideDisplay ─────────────────────────────────────────────────────────

export function SideBySideDisplay({ toolA, toolB }: Props) {
  const rows = buildRows(toolA, toolB);

  return (
    <div className="space-y-10">
      {/* Desktop side-by-side / mobile tabs */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-8">
        <ToolColumn tool={toolA} />
        <ToolColumn tool={toolB} />
      </div>

      {/* Mobile tabbed view */}
      <div className="md:hidden">
        <MobileTabsView toolA={toolA} toolB={toolB} />
      </div>

      {/* Spec grid — always visible */}
      <section aria-labelledby="spec-grid-heading">
        <h2
          id="spec-grid-heading"
          className="mb-4 text-2xl font-semibold tracking-tight text-text"
        >
          Side-by-side specs
        </h2>

        <div className="overflow-hidden rounded-xl border border-border">
          {/* Column headers */}
          <div className="grid grid-cols-2 divide-x divide-border border-b border-border bg-bg-subtle">
            <div className="flex items-center gap-2 px-4 py-3">
              <Image src={toolA.logo_url} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
              <span className="text-sm font-semibold text-text truncate">{toolA.name}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-3">
              <Image src={toolB.logo_url} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
              <span className="text-sm font-semibold text-text truncate">{toolB.name}</span>
            </div>
          </div>

          {/* Row labels shown in sidebar on md+ */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-sm">
              <thead className="sr-only">
                <tr>
                  <th>{toolA.name}</th>
                  <th>{toolB.name}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <td className="hidden w-40 shrink-0 border-r border-border bg-bg-subtle px-4 py-3 text-xs font-semibold uppercase tracking-widest text-text-subtle md:table-cell">
                      {row.label}
                    </td>
                    <td className="border-r border-border px-4 py-3 text-text-muted">{row.a}</td>
                    <td className="px-4 py-3 text-text-muted">{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden">
            {rows.map((row) => (
              <SpecRow key={row.label} {...row} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
