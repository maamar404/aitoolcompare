import fs from "fs";
import path from "path";
import type { SearchIndexEntry } from "@/types";

const INDEX_PATH = path.join(process.cwd(), "public", "blog-search-index.json");

export function getSearchIndex(): SearchIndexEntry[] {
  if (!fs.existsSync(INDEX_PATH)) return [];
  try {
    const raw = fs.readFileSync(INDEX_PATH, "utf-8");
    return JSON.parse(raw) as SearchIndexEntry[];
  } catch {
    return [];
  }
}
