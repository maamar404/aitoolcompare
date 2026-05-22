import Image from "next/image";
import Link from "next/link";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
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
      label: "Trains on data",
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

// ── ToolCard — full card used on mobile (stacked) and desktop (grid) ──────────

export function ToolColumn({ tool }: { tool: Tool }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-border bg-bg p-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-subtle p-1.5">
          <Image
            src={tool.symbol_url ?? tool.logo_url}
            alt=""
            width={52}
            height={52}
            className="object-contain"
          />
        </span>
        <div className="min-w-0">
          <p className="text-base font-bold text-text leading-tight">{tool.name}</p>
          <p className="mt-0.5 text-sm text-text-subtle leading-snug line-clamp-2">{tool.tagline}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-text">{tool.rating}</span>
        <span className="text-sm text-text-subtle">/ 5</span>
        <div className="ml-1 flex gap-0.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`h-4 w-4 ${i < Math.round(tool.rating) ? "text-warning" : "text-border-strong"}`}
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 1l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 10.8l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Verdict */}
      <p className="rounded-xl border border-border bg-bg-subtle px-4 py-3 text-sm leading-relaxed text-text-muted">
        {tool.verdict_short}
      </p>

      {/* Pros */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-success">Pros</p>
        <ul className="space-y-2">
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
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">Cons</p>
        <ul className="space-y-2">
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
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">Best for</p>
        <ul className="space-y-1 text-sm text-text-muted">
          {tool.best_for.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2 pt-1">
        <AffiliateCTA slug={tool.affiliate_slug} href={tool.website_url} label={`Try ${tool.name}`} className="w-full justify-center" />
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

// ── SideBySideDisplay ─────────────────────────────────────────────────────────

export function SideBySideDisplay({ toolA, toolB }: Props) {
  const rows = buildRows(toolA, toolB);

  return (
    <div className="space-y-8">
      {/* Tool cards — stacked on mobile, side-by-side on desktop */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        <ToolColumn tool={toolA} />
        <ToolColumn tool={toolB} />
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
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                <th className="w-[28%] border-r border-border px-3 py-4 md:px-4" />
                <th className="w-[36%] border-r border-border px-3 py-4 text-left md:px-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                      <Image src={toolA.symbol_url ?? toolA.logo_url} alt="" width={32} height={32} className="object-contain" />
                    </span>
                    <span className="truncate text-sm font-semibold text-text">{toolA.name}</span>
                  </div>
                </th>
                <th className="w-[36%] px-3 py-4 text-left md:px-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                      <Image src={toolB.symbol_url ?? toolB.logo_url} alt="" width={32} height={32} className="object-contain" />
                    </span>
                    <span className="truncate text-sm font-semibold text-text">{toolB.name}</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="border-r border-border bg-bg-subtle px-3 py-3 text-xs font-semibold uppercase leading-tight tracking-widest text-text-subtle md:px-4">
                    {row.label}
                  </td>
                  <td className="border-r border-border px-3 py-3 text-sm text-text-muted md:px-4">
                    {row.a}
                  </td>
                  <td className="px-3 py-3 text-sm text-text-muted md:px-4">
                    {row.b}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
