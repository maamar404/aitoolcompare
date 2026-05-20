"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav } from "@/config/nav";

type Props = { siteName: string };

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
          <ul className="flex flex-col py-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-6 py-3 text-sm font-medium text-text-muted hover:bg-bg-subtle hover:text-text"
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
