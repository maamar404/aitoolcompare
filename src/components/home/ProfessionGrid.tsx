import React from "react";
import Link from "next/link";
import { getPublishedProfessions } from "@/data/professions";
import { getToolsByProfession } from "@/lib/tools";


const PROFESSION_ICONS: Record<string, () => React.ReactElement> = {
  therapists: TherapistIcon,
  "real-estate-agents": HouseIcon,
  teachers: BookIcon,
};

export function ProfessionGrid() {
  const professions = getPublishedProfessions();

  return (
    <section aria-labelledby="professions-heading" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div className="max-w-lg">
            <h2
              id="professions-heading"
              className="text-3xl font-semibold tracking-tight text-text"
            >
              Reviews built for your profession
            </h2>
            <p className="mt-3 text-base text-text-muted">
              General AI rankings don&apos;t account for HIPAA compliance, MLS
              integrations, or FERPA requirements. We do.
            </p>
          </div>
          <Link
            href="/for"
            className="shrink-0 text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            All professions →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {professions.map((prof) => {
            const tools = getToolsByProfession(prof.slug);
            const Icon = PROFESSION_ICONS[prof.slug] ?? DefaultIcon;

            return (
              <Link
                key={prof.slug}
                href={`/for/${prof.slug}`}
                className="group flex flex-col gap-5 rounded-xl border border-border bg-bg-subtle p-6 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                  <Icon />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-text transition-colors duration-150 group-hover:text-accent">
                    {prof.name_plural}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {prof.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between text-sm">
                  <span className="text-text-subtle">
                    {tools.length} tool{tools.length !== 1 ? "s" : ""} reviewed
                  </span>
                  <span className="font-semibold text-accent">Browse →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TherapistIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 3a3 3 0 100 6 3 3 0 000-6z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 17c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 9.5c1.5.5 2.5 1.8 2.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function HouseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10.5L10 3l7 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9v7a1 1 0 001 1h3v-4h2v4h3a1 1 0 001-1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4a1 1 0 011-1h5v14H5a1 1 0 01-1-1V4z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 3h5a1 1 0 011 1v12a1 1 0 01-1 1h-5V3z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 7h4M10 10h4M10 13h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DefaultIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
