import { getAllTools } from "@/lib/tools";
import { getPublishedProfessions } from "@/data/professions";

export function TrustBlock() {
  const toolCount = getAllTools().length;
  const professionCount = getPublishedProfessions().length;

  const stats = [
    { value: String(toolCount), label: "tools reviewed" },
    { value: String(professionCount), label: "professions covered" },
    { value: "0", label: "vendor-paid placements" },
    { value: "100%", label: "independent research" },
  ];

  return (
    <section aria-label="Editorial standards" className="border-b border-border">
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
          {stats.map(({ value, label }) => (
            <div key={label} className="px-6 py-8 text-center first:pl-0 last:pr-0 md:px-8">
              <dt className="text-4xl font-bold tracking-tight text-text">{value}</dt>
              <dd className="mt-1 text-sm text-text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
