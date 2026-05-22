"use client";

import * as React from "react";
import Image from "next/image";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { CompareToolListItem } from "@/lib/compare";

type Props = {
  label: string;
  tools: CompareToolListItem[];
  value: string | null;
  disabledSlug?: string | null;
  onChange: (slug: string) => void;
};

export function ToolSelector({ label, tools, value, disabledSlug, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const selected = tools.find((t) => t.slug === value) ?? null;
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      // Defer blur past cmdk's internal focus call
      setTimeout(() => inputRef.current?.blur(), 0);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium uppercase tracking-widest text-text-subtle">
        {label}
      </span>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          aria-expanded={open}
          aria-label={`Select ${label}`}
          className="inline-flex h-auto w-full items-center justify-start gap-3 rounded-xl border border-border bg-bg px-4 py-3 text-left text-sm font-normal transition-colors duration-150 hover:bg-bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 aria-expanded:bg-bg-subtle"
        >
          {selected ? (
            <>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg p-1">
                <Image
                  src={selected.symbol_url ?? selected.logo_url}
                  alt=""
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </span>
              <span className="truncate text-text">{selected.name}</span>
            </>
          ) : (
            <span className="text-text-subtle">Search for a tool…</span>
          )}
          <svg
            className="ml-auto h-4 w-4 shrink-0 text-text-subtle"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </PopoverTrigger>
        <PopoverContent
          className="w-75 p-0"
          align="start"
          sideOffset={4}
        >
          <Command>
            <CommandInput placeholder="Search tools…" ref={inputRef} />
            <CommandList>
              <CommandEmpty>No tools found.</CommandEmpty>
              <CommandGroup>
                {tools.map((tool) => (
                  <CommandItem
                    key={tool.slug}
                    value={tool.name}
                    disabled={tool.slug === disabledSlug}
                    data-checked={tool.slug === value}
                    onSelect={() => {
                      onChange(tool.slug);
                      setOpen(false);
                    }}
                    className="gap-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-bg p-0.5">
                      <Image
                        src={tool.symbol_url ?? tool.logo_url}
                        alt=""
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                    </span>
                    <span className="truncate">{tool.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
