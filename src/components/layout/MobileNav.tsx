"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ChevronDown } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { professionDropdown, taskDropdown, mainNavLinks } from "@/config/nav";

type Props = { siteName: string };

function MobileSection({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-6 py-3 text-sm font-semibold text-text hover:bg-bg-subtle transition-colors duration-150"
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 text-text-subtle transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul className="border-t border-border bg-bg-subtle">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block px-8 py-2.5 text-sm text-text-muted hover:text-text transition-colors duration-150"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function MobileNav({ siteName }: Props) {
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="flex h-11 w-11 items-center justify-center rounded-md text-text-muted hover:bg-bg-subtle md:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="left" className="bg-bg w-72 p-0">
        <SheetHeader className="border-b border-border px-6 py-4">
          <SheetTitle className="text-left">
            <Image
              src="/images/toolentra-logo.svg"
              alt={siteName}
              width={120}
              height={32}
              className="h-7 w-auto"
            />
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col divide-y divide-border py-2">
            <MobileSection label={professionDropdown.label} items={professionDropdown.items} />
            <MobileSection label={taskDropdown.label} items={taskDropdown.items} />
            {mainNavLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-6 py-3 text-sm font-medium text-text-muted hover:bg-bg-subtle hover:text-text transition-colors duration-150"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
