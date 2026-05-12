/**
 * Prints the migration SQL and the direct link to run it in the Supabase SQL editor.
 * Supabase REST API does not support DDL statements over HTTP — use the dashboard.
 */
import { readFileSync } from "fs";
import { join } from "path";

const url = process.env["NEXT_PUBLIC_SUPABASE_URL"];
if (!url) { console.error("Missing NEXT_PUBLIC_SUPABASE_URL"); process.exit(1); }

const projectRef = url.replace("https://", "").replace(".supabase.co", "");
const sql = readFileSync(join(process.cwd(), "supabase/migrations/0001_initial.sql"), "utf8");

console.log(`Open this URL and paste the SQL below:\nhttps://supabase.com/dashboard/project/${projectRef}/sql/new\n`);
console.log(sql);
