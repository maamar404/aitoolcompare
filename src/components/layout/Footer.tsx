import Link from "next/link";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { NewsletterSignup } from "./NewsletterSignup";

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
            <Link href="/" className="text-base font-bold tracking-tight text-text hover:text-accent">
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm text-text-subtle leading-relaxed">
              Honest, independent AI tool reviews. We test the tools. We don&apos;t sell them.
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

        {/* Newsletter */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="max-w-sm">
            <p className="mb-3 text-sm font-semibold text-text">Stay up to date</p>
            <NewsletterSignup compact />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-border pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-subtle">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-text-subtle">
            We earn a commission from affiliate links.{" "}
            <Link href="/disclosure" className="underline hover:text-text">
              See disclosure.
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
