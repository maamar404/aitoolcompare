import { createClient } from "@supabase/supabase-js";
import ws from "ws";

const url = process.env["NEXT_PUBLIC_SUPABASE_URL"]!;
const key = process.env["SUPABASE_SERVICE_ROLE_KEY"]!;

const supabase = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
  realtime: { transport: ws as unknown as typeof WebSocket },
});

async function main() {
  const tables = ["newsletter_subscribers", "contact_submissions", "affiliate_clicks"];

  // 1. Check tables exist via a select (service role bypasses RLS)
  console.log("=== Table existence (service role) ===");
  for (const table of tables) {
    const { error } = await supabase.from(table).select("id").limit(0);
    if (error) {
      console.log(`FAIL  ${table}: ${error.message}`);
    } else {
      console.log(`PASS  ${table}: exists`);
    }
  }

  // 2. Verify anon role CANNOT insert (RLS blocking)
  console.log("\n=== RLS blocking anon inserts ===");
  const anonClient = createClient(url, process.env["NEXT_PUBLIC_SUPABASE_ANON_KEY"]!, {
    auth: { autoRefreshToken: false, persistSession: false },
    realtime: { transport: ws as unknown as typeof WebSocket },
  });

  const { error: anonErr } = await anonClient
    .from("newsletter_subscribers")
    .insert({ email: "rls-test@example.com" });

  if (anonErr) {
    console.log(`PASS  anon insert blocked: ${anonErr.message}`);
  } else {
    console.log("FAIL  anon insert succeeded — RLS not working");
    // Clean up the test row
    await supabase.from("newsletter_subscribers").delete().eq("email", "rls-test@example.com");
  }

  // 3. Verify service role CAN insert (bypasses RLS)
  console.log("\n=== Service role insert ===");
  const { error: insertErr } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: "rls-test-service@example.com", source: "migration-test" });

  if (insertErr) {
    console.log(`FAIL  service role insert failed: ${insertErr.message}`);
  } else {
    console.log("PASS  service role inserted successfully");
    // Clean up
    await supabase.from("newsletter_subscribers").delete().eq("email", "rls-test-service@example.com");
    console.log("PASS  cleanup done");
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
