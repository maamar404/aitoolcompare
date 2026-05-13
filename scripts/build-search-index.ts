/**
 * Generates public/blog-search-index.json at build time.
 * Run via: tsx scripts/build-search-index.ts
 * Budget: under 50KB.
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const OUTPUT_PATH = path.join(process.cwd(), "public", "blog-search-index.json");

type SearchEntry = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  reading_time: string;
};

function buildIndex(): SearchEntry[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));
  const entries: SearchEntry[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data, content } = matter(raw);

    // Skip non-blog or invalid entries
    if (data.type !== "blog" || !data.slug || !data.title) continue;

    entries.push({
      slug: data.slug as string,
      title: data.title as string,
      excerpt: (data.excerpt as string | undefined) ?? "",
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      date: (data.published_at as string | undefined) ?? "",
      reading_time: readingTime(content).text,
    });
  }

  // Newest first
  return entries.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

const index = buildIndex();
const json = JSON.stringify(index);

// Enforce 50KB budget
const sizeKb = Buffer.byteLength(json, "utf8") / 1024;
if (sizeKb > 50) {
  console.error(
    `[build-search-index] Index exceeds 50KB budget: ${sizeKb.toFixed(1)}KB`,
  );
  process.exit(1);
}

fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
fs.writeFileSync(OUTPUT_PATH, json, "utf-8");
console.log(
  `[build-search-index] Wrote ${index.length} entries (${sizeKb.toFixed(1)}KB) → ${OUTPUT_PATH}`,
);
