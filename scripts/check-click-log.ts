import { createClient } from "@supabase/supabase-js";
import ws from "ws";

const url = process.env["NEXT_PUBLIC_SUPABASE_URL"]!;
const key = process.env["SUPABASE_SERVICE_ROLE_KEY"]!;

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
  realtime: { transport: ws as unknown as typeof WebSocket },
});

async function main() {
  const { data, error } = await supabase
    .from("affiliate_clicks")
    .select("slug, referrer, created_at")
    .eq("slug", "test-tool")
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) { console.error("FAIL", error.message); process.exit(1); }
  if (data && data.length > 0) {
    console.log(`PASS  ${data.length} click row(s) logged for 'test-tool':`);
    data.forEach((r: { slug: string; created_at: string }) =>
      console.log(`      slug=${r.slug} at=${r.created_at}`)
    );
  } else {
    console.log("FAIL  no rows found — click may not have logged");
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
