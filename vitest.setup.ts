// Provide env vars required by src/lib/env.ts during Vitest runs.
process.env["NEXT_PUBLIC_SITE_URL"] = "https://test.example.com";
process.env["NEXT_PUBLIC_SUPABASE_URL"] = "https://test.supabase.co";
process.env["NEXT_PUBLIC_SUPABASE_ANON_KEY"] = "test-anon-key";
