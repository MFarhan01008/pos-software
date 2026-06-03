/**
 * Server Supabase client — install @supabase/ssr when connecting.
 * See SUPABASE_SETUP.md for full setup.
 */

// import { createServerClient } from "@supabase/ssr";
// import { cookies } from "next/headers";

export async function createClient() {
  throw new Error(
    "Supabase is not configured yet. See SUPABASE_SETUP.md for setup steps."
  );

  // const cookieStore = await cookies();
  // return createServerClient(
  //   process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //   process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  //   {
  //     cookies: {
  //       getAll: () => cookieStore.getAll(),
  //       setAll: (cookiesToSet) => {
  //         cookiesToSet.forEach(({ name, value, options }) =>
  //           cookieStore.set(name, value, options)
  //         );
  //       },
  //     },
  //   }
  // );
}
