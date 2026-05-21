import React from "react";
import Link from "next/link";
import { getPublishedProfessions } from "@/data/professions";
import { getToolsByProfession } from "@/lib/tools";

const PROFESSION_META: Record<string, { icon: () => React.ReactElement; compliance: string }> = {
  therapists: {
    icon: TherapistIcon,
    compliance: "HIPAA · BAA · SOC 2",
  },
  "real-estate-agents": {
    icon: HouseIcon,
    compliance: "MLS integration · No HIPAA required",
  },
  teachers: {
    icon: BookIcon,
    compliance: "FERPA · COPPA · GDPR",
  },
};

export function ProfessionGrid() {
  const professions = getPublishedProfessions();

  return (
    <section aria-labelledby="professions-heading" className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            Built for your workflow
          </p>
          <h2
            id="professions-heading"
            className="text-3xl font-bold tracking-tight text-text md:text-4xl"
          >
            Reviews that understand your profession
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            General AI rankings don&apos;t account for HIPAA compliance, MLS integrations, or FERPA requirements. Every review is written through the lens of what actually matters for your work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {professions.map((prof) => {
            const tools = getToolsByProfession(prof.slug);
            const meta = PROFESSION_META[prof.slug];
            const Icon = meta?.icon ?? DefaultIcon;

            return (
              <Link
                key={prof.slug}
                href={`/for/${prof.slug}`}
                className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-bg p-6 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {/* Accent corner accent */}
                <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-[80px] bg-accent-bg opacity-60 transition-opacity duration-150 group-hover:opacity-100" aria-hidden="true" />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-accent-bg text-accent">
                  <Icon />
                </div>

                <div className="relative flex-1">
                  <h3 className="text-xl font-bold text-text group-hover:text-accent transition-colors duration-150">
                    {prof.name_plural}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {prof.description}
                  </p>
                </div>

                <div className="relative flex flex-col gap-3 border-t border-border pt-4">
                  {meta?.compliance && (
                    <p className="text-xs font-medium text-text-subtle">
                      {meta.compliance}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-text-muted">
                      {tools.length} tool{tools.length !== 1 ? "s" : ""} reviewed
                    </span>
                    <span className="text-sm font-bold text-accent group-hover:translate-x-0.5 transition-transform duration-150">
                      Explore →
                    </span>
                  </div>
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
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 11.5c1.5.8 2.5 2.3 2.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function HouseIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 12.5L12 4l9 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10.5V20a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 4a1 1 0 0 1 1-1h6v18H5a1 1 0 0 1-1-1V4z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 3h7a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-7V3z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 8h4M13 12h4M13 16h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DefaultIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
