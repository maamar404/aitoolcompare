"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useTransition } from "react";
import { AffiliateCTA } from "@/components/content/AffiliateCTA";
import type { Tool } from "@/types";
import type { Category } from "@/types";
import type { Profession } from "@/types";

type Props = {
  tools: Tool[];
  categories: Category[];
  professions: Profession[];
};

function StarIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1.5l1.84 3.73 4.11.6-2.98 2.9.71 4.1L8 10.77l-3.68 1.06.71-4.1L2.05 5.83l4.11-.6L8 1.5z" />
    </svg>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-bg-muted px-2.5 py-0.5 text-xs font-medium text-text-muted">
      {children}
    </span>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        active
          ? "border-accent bg-accent text-white"
          : "border-border bg-bg text-text-muted hover:border-border-strong hover:text-text"
      }`}
    >
      {children}
    </button>
  );
}

export function ToolsGrid({ tools, categories, professions }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const search = searchParams.get("q") ?? "";
  const activeProfession = searchParams.get("profession") ?? "";
  const activeCategory = searchParams.get("category") ?? "";
  const activeFilter = searchParams.get("filter") ?? "";

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    startTransition(() => {
      router.replace(`/tools?${params.toString()}`, { scroll: false });
    });
  }

  function toggleParam(key: string, value: string) {
    const current = searchParams.get(key) ?? "";
    setParam(key, current === value ? "" : value);
  }

  const filtered = useMemo(() => {
    let result = tools;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.description_short.toLowerCase().includes(q),
      );
    }

    if (activeProfession) {
      result = result.filter((t) =>
        t.primary_profession_ids.includes(activeProfession),
      );
    }

    if (activeCategory) {
      result = result.filter((t) => t.category_ids.includes(activeCategory));
    }

    if (activeFilter === "free") {
      result = result.filter((t) => t.has_free_tier);
    } else if (activeFilter === "hipaa") {
      result = result.filter((t) => t.is_hipaa_compliant);
    } else if (activeFilter === "trial") {
      result = result.filter((t) => t.has_free_trial);
    }

    return result.sort((a, b) => b.rating - a.rating);
  }, [tools, search, activeProfession, activeCategory, activeFilter]);

  const hasFilters = search || activeProfession || activeCategory || activeFilter;

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
          <svg className="h-4 w-4 text-text-subtle" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <input
          type="search"
          placeholder="Search tools…"
          value={search}
          onChange={(e) => setParam("q", e.target.value)}
          className="w-full rounded-xl border border-border bg-bg py-3 pl-10 pr-4 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        />
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Professions */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">Profession</p>
          <div className="flex flex-wrap gap-2">
            {professions.map((p) => (
              <FilterPill
                key={p.slug}
                active={activeProfession === p.slug}
                onClick={() => toggleParam("profession", p.slug)}
              >
                {p.name_plural}
              </FilterPill>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <FilterPill
                key={c.slug}
                active={activeCategory === c.slug}
                onClick={() => toggleParam("category", c.slug)}
              >
                {c.name}
              </FilterPill>
            ))}
          </div>
        </div>

        {/* Quick filters */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-text-subtle">Quick filters</p>
          <div className="flex flex-wrap gap-2">
            {[
              { value: "free", label: "Free tier" },
              { value: "trial", label: "Free trial" },
              { value: "hipaa", label: "HIPAA compliant" },
            ].map((f) => (
              <FilterPill
                key={f.value}
                active={activeFilter === f.value}
                onClick={() => toggleParam("filter", f.value)}
              >
                {f.label}
              </FilterPill>
            ))}
          </div>
        </div>

        {/* Clear */}
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              startTransition(() => {
                router.replace("/tools", { scroll: false });
              });
            }}
            className="text-xs font-medium text-text-subtle underline underline-offset-2 transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-text-subtle">
        {filtered.length} {filtered.length === 1 ? "tool" : "tools"}{hasFilters ? " matched" : " reviewed"}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <article
              key={tool.slug}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-bg p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle"
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-subtle p-1.5">
                  <Image
                    src={tool.logo_url}
                    alt={`${tool.name} logo`}
                    width={36}
                    height={36}
                    className="h-auto max-h-8 w-auto max-w-9 object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="font-semibold text-text transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  >
                    {tool.name}
                  </Link>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-text-subtle">
                    <StarIcon />
                    <span>{tool.rating.toFixed(1)}</span>
                    <span>/5</span>
                  </div>
                </div>
                {/* Rating badge */}
                <div className="shrink-0 rounded-lg bg-accent-bg px-2 py-1 text-center">
                  <p className="text-sm font-bold text-accent">{tool.rating.toFixed(1)}</p>
                </div>
              </div>

              {/* Verdict */}
              <p className="line-clamp-2 text-sm leading-relaxed text-text-muted">
                {tool.verdict_short}
              </p>

              {/* Chips */}
              <div className="flex flex-wrap gap-1.5">
                {tool.has_free_tier && <Chip>Free tier</Chip>}
                {tool.has_free_trial && <Chip>{tool.trial_days ? `${tool.trial_days}-day trial` : "Free trial"}</Chip>}
                {tool.is_hipaa_compliant && <Chip>HIPAA ✓</Chip>}
                {tool.is_soc2_compliant && <Chip>SOC 2 ✓</Chip>}
                {tool.is_ferpa_compliant && <Chip>FERPA ✓</Chip>}
                {tool.starting_price_usd === 0 && <Chip>Free</Chip>}
                {tool.starting_price_usd !== null && tool.starting_price_usd > 0 && (
                  <Chip>From ${tool.starting_price_usd}/mo</Chip>
                )}
                {tool.starting_price_usd === null && <Chip>Custom pricing</Chip>}
              </div>

              {/* CTAs */}
              <div className="mt-auto flex gap-2 pt-1">
                <AffiliateCTA
                  slug={tool.affiliate_slug}
                  href={tool.website_url}
                  label="Try it"
                  className="flex-1 justify-center py-2 text-xs"
                />
                <Link
                  href={`/tools/${tool.slug}`}
                  className="flex-1 rounded-lg border border-border bg-bg-subtle px-3 py-2 text-center text-xs font-semibold text-text transition-colors duration-150 hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
                >
                  Full profile
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-bg-subtle px-6 py-16 text-center">
          <p className="text-lg font-medium text-text">No tools matched</p>
          <p className="mt-2 text-sm text-text-muted">Try adjusting your filters or search term.</p>
        </div>
      )}
    </div>
  );
}
