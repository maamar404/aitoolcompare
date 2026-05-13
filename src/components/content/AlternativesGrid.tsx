import Image from "next/image";
import Link from "next/link";
import { getToolBySlug } from "@/lib/tools";

type Props = { toolSlugs: string[] };

export function AlternativesGrid({ toolSlugs }: Props) {
  const tools = toolSlugs.map((slug) => {
    try {
      return getToolBySlug(slug);
    } catch {
      return null;
    }
  }).filter((t) => t !== null);

  if (tools.length === 0) return null;

  return (
    <div className="not-prose my-8">
      <h3 className="mb-4 text-xl font-semibold text-text">Alternatives to consider</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const reviewPath = tool.primary_profession_ids[0]
            ? `/for/${tool.primary_profession_ids[0]}/${tool.slug}-review`
            : `/tools/${tool.slug}`;

          return (
            <Link
              key={tool.slug}
              href={reviewPath}
              className="group flex flex-col gap-3 rounded-lg border border-border bg-bg-subtle p-4 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-bg p-1.5">
                  <Image
                    src={tool.logo_url}
                    alt={`${tool.name} logo`}
                    width={32}
                    height={32}
                    className="h-auto max-h-7 w-auto max-w-[32px] object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors duration-150">
                    {tool.name}
                  </p>
                  <p className="text-xs text-text-subtle">
                    {tool.rating.toFixed(1)} / 5
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-text-muted line-clamp-2">
                {tool.description_short}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
