import Link from "next/link";
import { mainNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 text-lg font-bold tracking-tight text-text hover:text-accent"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden md:flex">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-sm font-medium text-text-muted hover:bg-bg-subtle hover:text-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile nav trigger */}
          <MobileNav siteName={siteConfig.name} />
        </div>
      </Container>
    </header>
  );
}
