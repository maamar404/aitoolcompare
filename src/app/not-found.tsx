import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { mainNav } from "@/config/nav";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you were looking for doesn't exist.",
  robots: { index: false, follow: false },
};

const popularLinks = [
  { label: "AI Tools for Therapists", href: "/for/therapists" },
  { label: "AI Tools for Real Estate Agents", href: "/for/real-estate-agents" },
  { label: "AI Tools for Teachers", href: "/for/teachers" },
  { label: "Compare Tools", href: "/compare" },
  { label: "Blog", href: "/blog" },
];

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-text md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-lg text-text-muted">
        That page doesn&apos;t exist or may have moved. Try one of the links
        below.
      </p>

      {/* Quick links */}
      <nav aria-label="Popular pages" className="mt-10">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-text-subtle">
          Popular pages
        </p>
        <ul className="flex flex-col items-center gap-2">
          {popularLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-base text-accent underline underline-offset-2 transition-colors duration-150 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 13L5 8l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to home
        </Link>
      </div>
    </Container>
  );
}
