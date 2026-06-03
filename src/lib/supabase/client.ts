/**
 * Browser Supabase client — install @supabase/ssr when connecting.
 *
 * npm install @supabase/supabase-js @supabase/ssr
 *
 * Then uncomment the implementation below and add .env.local keys.
 */

// import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  throw new Error(
    "Supabase is not configured yet. See SUPABASE_SETUP.md for setup steps."
  );

  // return createBrowserClient(
  //   process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  // );
}
