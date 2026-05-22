"use client";

import Image from "next/image";
import { getToolBySlug } from "@/lib/tools";

type Props = {
  toolA: string;
  toolB: string;
};

type SpecRowData = {
  label: string;
  a: string;
  b: string;
};

function yesNo(value: boolean): string {
  return value ? "Yes" : "No";
}

function formatPrice(usd: number | null, model: string): string {
  if (usd === null) return "Custom / contact sales";
  if (usd === 0) return "Free tier available";
  return `From $${usd % 1 === 0 ? usd : usd.toFixed(2)} / mo (${model})`;
}

function buildRows(
  a: ReturnType<typeof getToolBySlug>,
  b: ReturnType<typeof getToolBySlug>,
): SpecRowData[] {
  return [
    {
      label: "Starting price",
      a: formatPrice(a.starting_price_usd, a.pricing_model),
      b: formatPrice(b.starting_price_usd, b.pricing_model),
    },
    {
      label: "Free tier",
      a: yesNo(a.has_free_tier),
      b: yesNo(b.has_free_tier),
    },
    {
      label: "Free trial",
      a: a.has_free_trial
        ? a.trial_days
          ? `${a.trial_days}-day trial`
          : "Yes"
        : "No",
      b: b.has_free_trial
        ? b.trial_days
          ? `${b.trial_days}-day trial`
          : "Yes"
        : "No",
    },
    {
      label: "HIPAA compliant",
      a: yesNo(a.is_hipaa_compliant),
      b: yesNo(b.is_hipaa_compliant),
    },
    {
      label: "SOC 2",
      a: a.is_soc2_compliant !== undefined ? yesNo(a.is_soc2_compliant) : "—",
      b: b.is_soc2_compliant !== undefined ? yesNo(b.is_soc2_compliant) : "—",
    },
    {
      label: "FERPA compliant",
      a: a.is_ferpa_compliant !== undefined ? yesNo(a.is_ferpa_compliant) : "—",
      b: b.is_ferpa_compliant !== undefined ? yesNo(b.is_ferpa_compliant) : "—",
    },
    {
      label: "Trains on data",
      a: yesNo(a.trains_on_user_data),
      b: yesNo(b.trains_on_user_data),
    },
    {
      label: "Pricing model",
      a: a.pricing_model.replace(/-/g, " "),
      b: b.pricing_model.replace(/-/g, " "),
    },
    {
      label: "Integrations",
      a: a.integrations.slice(0, 3).map((i) => i.name).join(", ") || "—",
      b: b.integrations.slice(0, 3).map((i) => i.name).join(", ") || "—",
    },
    {
      label: "Rating",
      a: `${a.rating.toFixed(1)} / 5`,
      b: `${b.rating.toFixed(1)} / 5`,
    },
  ];
}

export function SpecGrid({ toolA, toolB }: Props) {
  const a = getToolBySlug(toolA);
  const b = getToolBySlug(toolB);
  const rows = buildRows(a, b);

  return (
    <div className="not-prose my-8 px-4 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-bg-subtle">
              {/* Empty label column */}
              <th className="w-[28%] border-r border-border px-3 py-4 md:px-5" />
              <th className="w-[36%] border-r border-border px-3 py-4 text-left md:px-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                    <Image
                      src={a.symbol_url ?? a.logo_url}
                      alt=""
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </span>
                  <span className="truncate font-semibold text-text">{a.name}</span>
                </div>
              </th>
              <th className="w-[36%] px-3 py-4 text-left md:px-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                    <Image
                      src={b.symbol_url ?? b.logo_url}
                      alt=""
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                  </span>
                  <span className="truncate font-semibold text-text">{b.name}</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-border">
                <td className="border-r border-border bg-bg-subtle px-3 py-3 text-xs font-semibold uppercase leading-tight tracking-widest text-text-subtle md:px-5">
                  {row.label}
                </td>
                <td className="border-r border-border px-3 py-3 text-sm text-text-muted md:px-5">
                  {row.a}
                </td>
                <td className="px-3 py-3 text-sm text-text-muted md:px-5">
                  {row.b}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
