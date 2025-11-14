console.log("🟪 supabase CLIENT FILE LOADED");

import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  console.log("🟪 createClient() CALLED");
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
