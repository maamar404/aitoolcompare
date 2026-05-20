import type { Metadata } from "next";
import Link from "next/link";
import { getAllTasks } from "@/lib/tasks";
import { getPublishedProfessions } from "@/data/professions";
import { buildCanonicalUrl, buildOgImageUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/layout/Container";

// ── Metadata ──────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "AI Tasks by Profession",
  description:
    "Browse AI tools by the job they solve — progress notes, lesson planning, listing copywriting, market analysis, and more.",
  alternates: { canonical: buildCanonicalUrl("/tasks") },
  openGraph: {
    type: "website",
    url: buildCanonicalUrl("/tasks"),
    title: "AI Tasks by Profession",
    description:
      "Browse AI tools by the job they solve — progress notes, lesson planning, listing copywriting, market analysis, and more.",
    images: [
      {
        url: buildOgImageUrl(
          `/api/og?title=${encodeURIComponent("AI Tasks by Profession")}&type=index`,
        ),
        width: 1200,
        height: 630,
        alt: "AI Tasks by Profession",
      },
    ],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tasks by Profession",
    description:
      "Browse AI tools by the job they solve — progress notes, lesson planning, listing copywriting, market analysis, and more.",
    images: [
      buildOgImageUrl(
        `/api/og?title=${encodeURIComponent("AI Tasks by Profession")}&type=index`,
      ),
    ],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default function TasksIndexPage() {
  const tasks = getAllTasks();
  const professions = getPublishedProfessions();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Tasks", href: "/tasks" },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-subtle">
        <Container className="py-12 md:py-16">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight text-text md:text-5xl">
              Browse AI tools by task
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Find the right AI tool for a specific job — not a profession. Every
              task page lists reviewed tools, honest ratings, and links to full
              reviews.
            </p>
          </div>
        </Container>
      </div>

      <Container className="py-12 md:py-16">
        <div className="space-y-14">
          {professions.map((prof) => {
            const profTasks = tasks.filter((t) =>
              t.profession_ids.includes(prof.slug),
            );
            if (profTasks.length === 0) return null;

            return (
              <section
                key={prof.slug}
                aria-labelledby={`${prof.slug}-heading`}
              >
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h2
                    id={`${prof.slug}-heading`}
                    className="text-3xl font-semibold tracking-tight text-text"
                  >
                    {prof.name_plural}
                  </h2>
                  <Link
                    href={`/for/${prof.slug}`}
                    className="shrink-0 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    All {prof.name_plural.toLowerCase()} tools →
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {profTasks.map((task) => (
                    <Link
                      key={task.slug}
                      href={`/tasks/${task.slug}`}
                      className="group flex flex-col gap-3 rounded-xl border border-border bg-bg-subtle p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                          <TaskIcon />
                        </div>
                        <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150">
                          {task.name}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
                        {task.description}
                      </p>
                      <span className="text-sm font-medium text-accent">
                        Browse tools →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

          {/* ── Cross-profession tasks ─────────────────────────────────── */}
          {(() => {
            const crossTasks = tasks.filter((t) => t.profession_ids.length > 1);
            if (crossTasks.length === 0) return null;
            return (
              <section aria-labelledby="cross-profession-heading">
                <h2
                  id="cross-profession-heading"
                  className="mb-6 text-3xl font-semibold tracking-tight text-text"
                >
                  All professions
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {crossTasks.map((task) => (
                    <Link
                      key={task.slug}
                      href={`/tasks/${task.slug}`}
                      className="group flex flex-col gap-3 rounded-xl border border-border bg-bg-subtle p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-bg text-accent">
                          <TaskIcon />
                        </div>
                        <p className="font-semibold text-text group-hover:text-accent transition-colors duration-150">
                          {task.name}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-text-muted line-clamp-2">
                        {task.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {task.profession_ids.map((id) => {
                          const p = professions.find((pr) => pr.slug === id);
                          return p ? (
                            <span
                              key={id}
                              className="rounded-full bg-bg-muted px-2 py-0.5 text-xs font-medium text-text-muted"
                            >
                              {p.name_plural}
                            </span>
                          ) : null;
                        })}
                      </div>
                      <span className="text-sm font-medium text-accent">
                        Browse tools →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}
        </div>
      </Container>
    </>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TaskIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 5h10M3 8h6M3 11h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
