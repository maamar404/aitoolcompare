"use client";

import { getToolBySlug } from "@/lib/tools";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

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
      label: "Trains on user data",
      a: yesNo(a.trains_on_user_data),
      b: yesNo(b.trains_on_user_data),
    },
    {
      label: "Pricing model",
      a: a.pricing_model.replace(/-/g, " "),
      b: b.pricing_model.replace(/-/g, " "),
    },
    {
      label: "Key integrations",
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
    <div className="not-prose my-8">
      {/* Desktop: two-column table */}
      <div className="hidden md:block">
        <table className="w-full rounded-lg border border-border bg-bg-subtle text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3 text-left font-semibold text-text">Feature</th>
              <th className="px-5 py-3 text-left font-semibold text-text">{a.name}</th>
              <th className="px-5 py-3 text-left font-semibold text-text">{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <td className="px-5 py-3 text-text-muted">{row.label}</td>
                <td className="px-5 py-3 text-text">{row.a}</td>
                <td className="px-5 py-3 text-text">{row.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: tab per tool */}
      <div className="md:hidden">
        <Tabs defaultValue="a">
          <TabsList className="mb-4 w-full">
            <TabsTrigger value="a" className="flex-1">{a.name}</TabsTrigger>
            <TabsTrigger value="b" className="flex-1">{b.name}</TabsTrigger>
          </TabsList>

          {(["a", "b"] as const).map((side) => {
            const tool = side === "a" ? a : b;
            return (
              <TabsContent key={side} value={side}>
                <div className="rounded-lg border border-border bg-bg-subtle">
                  {rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-4 border-b border-border px-4 py-3 last:border-0"
                    >
                      <span className="shrink-0 text-sm text-text-muted">{row.label}</span>
                      <span className="text-right text-sm text-text">
                        {side === "a" ? row.a : row.b}
                      </span>
                    </div>
                  ))}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
