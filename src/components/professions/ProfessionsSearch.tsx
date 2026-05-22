"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Profession } from "@/types";

type ProfessionWithCount = Profession & { toolCount: number };

type Props = {
  professions: ProfessionWithCount[];
};

export function ProfessionsSearch({ professions }: Props) {
  const [query, setQuery] = React.useState("");

  const filtered = query.trim()
    ? professions.filter(
        (p) =>
          p.name_plural.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()),
      )
    : professions;

  return (
    <div className="space-y-8">
      {/* Search bar */}
      <div className="relative max-w-lg">
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
          <svg
            className="h-4 w-4 text-text-subtle"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <label htmlFor="profession-search" className="sr-only">
          Search professions
        </label>
        <input
          id="profession-search"
          type="search"
          placeholder="Search professions…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-border bg-bg py-3 pl-10 pr-4 text-sm text-text placeholder:text-text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        />
      </div>

      {/* Results count */}
      <p className="text-sm text-text-subtle">
        {filtered.length} {filtered.length === 1 ? "profession" : "professions"}
        {query.trim() ? " matched" : " covered"}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prof) => (
            <Link
              key={prof.slug}
              href={`/for/${prof.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-bg transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {/* Banner image or placeholder */}
              <div className="relative h-40 w-full overflow-hidden bg-bg-muted">
                {prof.hero_image_url ? (
                  <Image
                    src={prof.hero_image_url}
                    alt={prof.hero_image_alt ?? `${prof.name_plural} banner`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-4xl text-text-subtle opacity-20">
                      {prof.name_plural[0]}
                    </span>
                  </div>
                )}
                {/* Tool count badge */}
                <span className="absolute bottom-3 right-3 rounded-full bg-bg/90 px-2.5 py-0.5 text-xs font-semibold text-text backdrop-blur-sm">
                  {prof.toolCount} tool{prof.toolCount !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Text */}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h2 className="text-lg font-semibold text-text transition-colors duration-150 group-hover:text-accent">
                  {prof.name_plural}
                </h2>
                <p className="text-sm leading-relaxed text-text-muted line-clamp-3">
                  {prof.description}
                </p>
                <span className="mt-auto pt-3 text-sm font-semibold text-accent">
                  Browse tools →
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-bg-subtle px-6 py-16 text-center">
          <p className="text-lg font-medium text-text">No professions matched</p>
          <p className="mt-2 text-sm text-text-muted">
            Try a different search term.
          </p>
        </div>
      )}
    </div>
  );
}
