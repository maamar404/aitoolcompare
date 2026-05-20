import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";

const footerSections = [
  { title: "Professions", items: footerNav.professions },
  { title: "Tools", items: footerNav.tools },
  { title: "Company", items: footerNav.legal },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle mt-auto">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label={siteConfig.name} className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
              <Image
                src="/images/toolentra-logo.svg"
                alt={siteConfig.name}
                width={120}
                height={32}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-3 text-sm text-text-subtle leading-relaxed">
              Honest, independent AI tool reviews. We research every tool in depth. We don&apos;t sell them.
            </p>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-text">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-text-muted hover:text-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-border pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-subtle">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-text-subtle">
            Independent reviews. No affiliate relationships.{" "}
            <Link href="/disclosure" className="underline hover:text-text">
              See disclosure.
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
