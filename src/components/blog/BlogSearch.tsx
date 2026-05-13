"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import type Fuse from "fuse.js";
import type { SearchIndexEntry } from "@/types";

const DEBOUNCE_MS = 150;

export function BlogSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<SearchIndexEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const fuseRef = useRef<Fuse<SearchIndexEntry> | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce: update debouncedQuery 150ms after the user stops typing
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_MS);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  // Run search whenever debouncedQuery changes
  useEffect(() => {
    if (!debouncedQuery.trim() || !fuseRef.current) {
      setResults([]);
      return;
    }
    const matches: SearchIndexEntry[] = fuseRef.current
      .search(debouncedQuery.trim())
      .slice(0, 8)
      .map((r) => r.item);
    setResults(matches);
  }, [debouncedQuery]);

  const loadIndex = useCallback(async () => {
    if (isLoaded) return;

    try {
      const [indexRes, fuseModule] = await Promise.all([
        fetch("/blog-search-index.json"),
        import("fuse.js"),
      ]);

      if (!indexRes.ok) return;

      const entries = (await indexRes.json()) as SearchIndexEntry[];
      const FuseCtor = fuseModule.default as new (
        list: SearchIndexEntry[],
        options: object,
      ) => Fuse<SearchIndexEntry>;

      fuseRef.current = new FuseCtor(entries, {
        keys: [
          { name: "title", weight: 2 },
          { name: "excerpt", weight: 1 },
          { name: "tags", weight: 1 },
        ],
        threshold: 0.35,
        includeScore: false,
      });

      setIsLoaded(true);
    } catch {
      // Index unavailable — search silently no-ops
    }
  }, [isLoaded]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }

  const showResults = debouncedQuery.trim().length > 0 && isLoaded;

  return (
    <div className="relative">
      <div className="relative">
        <label htmlFor="blog-search" className="sr-only">
          Search posts
        </label>
        <span
          className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-text-subtle"
          aria-hidden="true"
        >
          <SearchIcon />
        </span>
        <input
          id="blog-search"
          type="search"
          autoComplete="off"
          placeholder="Search posts…"
          value={query}
          onFocus={loadIndex}
          onChange={handleChange}
          className="w-full rounded-xl border border-border bg-bg-subtle py-3 pl-10 pr-4 text-sm text-text placeholder:text-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute inset-y-0 right-3 flex items-center px-1 text-text-subtle transition-colors duration-150 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            <ClearIcon />
          </button>
        )}
      </div>

      {/* Inline results dropdown */}
      {showResults && (
        <div
          role="listbox"
          aria-label="Search results"
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-border bg-bg shadow-lg"
        >
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-text-muted">
              No matches. Try broader keywords.
            </p>
          ) : (
            <ul>
              {results.map((entry) => (
                <li key={entry.slug} role="option" aria-selected="false">
                  <Link
                    href={`/blog/${entry.slug}`}
                    className="flex flex-col gap-1 px-4 py-3 transition-colors duration-150 hover:bg-bg-subtle focus-visible:bg-bg-subtle focus-visible:outline-none"
                    onClick={() => {
                      setQuery("");
                      setResults([]);
                    }}
                  >
                    <span className="text-sm font-semibold text-text">
                      {entry.title}
                    </span>
                    <span className="text-xs text-text-muted line-clamp-1">
                      {entry.excerpt}
                    </span>
                    <span className="text-xs text-text-subtle">
                      {entry.reading_time}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
