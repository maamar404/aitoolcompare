import { createClient } from "@supabase/supabase-js";
import { env, serverEnv } from "@/lib/env";

export function createSupabaseServerClient() {
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, serverEnv().SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

// Convenience alias — call this inside Server Actions / Route Handlers, not at module level
export const supabaseServer = () => createSupabaseServerClient();
