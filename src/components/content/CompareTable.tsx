import Image from "next/image";
import { getToolBySlug } from "@/lib/tools";

type Props = {
  toolASlug: string;
  toolBSlug: string;
};

function yesNo(val: boolean): string {
  return val ? "Yes" : "No";
}

function formatPrice(usd: number | null): string {
  if (usd === null) return "Custom pricing";
  if (usd === 0) return "Free";
  return `From $${usd}/mo`;
}

export function CompareTable({ toolASlug, toolBSlug }: Props) {
  const a = getToolBySlug(toolASlug);
  const b = getToolBySlug(toolBSlug);

  const rows = [
    { label: "Starting price", a: formatPrice(a.starting_price_usd), b: formatPrice(b.starting_price_usd) },
    { label: "Free tier", a: yesNo(a.has_free_tier), b: yesNo(b.has_free_tier) },
    { label: "Free trial", a: a.has_free_trial ? (a.trial_days ? `${a.trial_days}-day trial` : "Yes") : "No", b: b.has_free_trial ? (b.trial_days ? `${b.trial_days}-day trial` : "Yes") : "No" },
    { label: "HIPAA compliant", a: yesNo(a.is_hipaa_compliant), b: yesNo(b.is_hipaa_compliant) },
    { label: "SOC 2", a: a.is_soc2_compliant !== undefined ? yesNo(a.is_soc2_compliant) : "—", b: b.is_soc2_compliant !== undefined ? yesNo(b.is_soc2_compliant) : "—" },
    { label: "Trains on data", a: yesNo(a.trains_on_user_data), b: yesNo(b.trains_on_user_data) },
    { label: "Pricing model", a: a.pricing_model.replace(/-/g, " "), b: b.pricing_model.replace(/-/g, " ") },
    { label: "Rating", a: `${a.rating.toFixed(1)} / 5`, b: `${b.rating.toFixed(1)} / 5` },
  ];

  return (
    <div className="not-prose my-6 overflow-x-auto overflow-hidden rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-subtle">
            <th className="w-[30%] border-r border-border px-4 py-3" />
            <th className="w-[35%] border-r border-border px-4 py-4 text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                  <Image src={a.symbol_url ?? a.logo_url} alt="" width={32} height={32} className="object-contain" />
                </span>
                <span className="font-semibold text-text">{a.name}</span>
              </div>
            </th>
            <th className="w-[35%] px-4 py-4 text-left">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                  <Image src={b.symbol_url ?? b.logo_url} alt="" width={32} height={32} className="object-contain" />
                </span>
                <span className="font-semibold text-text">{b.name}</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-border">
              <td className="border-r border-border bg-bg-subtle px-4 py-3 text-xs font-semibold uppercase leading-tight tracking-widest text-text-subtle">
                {row.label}
              </td>
              <td className="border-r border-border px-4 py-3 text-sm text-text-muted">
                {row.a}
              </td>
              <td className="px-4 py-3 text-sm text-text-muted">
                {row.b}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
