import { getToolBySlug } from "@/lib/tools";

type Props = { toolSlug: string };

function formatPrice(usd: number | null | undefined, label?: string): string {
  if (usd === null || usd === undefined) return "Custom";
  if (usd === 0) return "Free";
  const base = `$${usd % 1 === 0 ? usd : usd.toFixed(2)}`;
  return label ? `${base} ${label}` : base;
}

export function PricingTable({ toolSlug }: Props) {
  const tool = getToolBySlug(toolSlug);
  const { pricing_tiers, pricing_model } = tool;

  if (pricing_tiers.length === 0) {
    return (
      <div className="not-prose my-8 rounded-lg border border-border bg-bg-subtle p-5 text-sm text-text-muted">
        Pricing requires a custom quote — contact {tool.name} directly.
      </div>
    );
  }

  return (
    <div className="not-prose my-8 overflow-x-auto">
      <div className="grid min-w-[560px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pricing_tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative flex flex-col rounded-lg border p-5 ${
              tier.is_recommended
                ? "border-accent bg-accent-bg pt-9"
                : "border-border bg-bg-subtle"
            }`}
          >
            {tier.is_recommended && (
              <span className="absolute top-0 left-0 w-full flex items-center justify-center rounded-t-lg bg-accent py-1.5 text-xs font-semibold text-white">
                Most popular
              </span>
            )}

            <div className="mb-4">
              <h4 className="text-base font-semibold text-text">{tier.name}</h4>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-text">
                  {formatPrice(tier.monthly_usd)}
                </span>
                {tier.monthly_usd !== null && tier.monthly_usd !== undefined && tier.monthly_usd > 0 && (
                  <span className="text-sm text-text-muted">
                    /{tier.per_unit_label ?? "mo"}
                  </span>
                )}
              </div>
              {tier.annual_usd !== null && tier.annual_usd !== undefined && tier.annual_usd > 0 && (
                <p className="mt-0.5 text-xs text-text-subtle">
                  {formatPrice(tier.annual_usd)}/mo billed annually
                </p>
              )}
            </div>

            {tier.user_limit && (
              <p className="mb-3 text-xs font-medium text-text-muted">
                Up to {tier.user_limit} users
              </p>
            )}

            <ul className="space-y-1.5">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {pricing_model === "usage-based" && (
        <p className="mt-3 text-xs text-text-subtle">
          * Usage-based pricing — costs scale with activity.
        </p>
      )}
    </div>
  );
}
