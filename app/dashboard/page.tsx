// app/dashboard/page.tsx
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import DashboardClient from '@/app/dashboard/dashboard-client';

export default async function DashboardPage() {
  const supabase = await createClient();

  // -----------------------------
  // 1. AUTH CHECK
  // -----------------------------
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  // -----------------------------
  // 2. GET PROFILE (BY USER ID)
  // -----------------------------
  const { data: profile, error: profileErr } = await supabase
    .from('profiles')
    .select('id, full_name, username, email')
    .eq('id', user.id)
    .maybeSingle();

  console.log("PROFILE:", profile);

  if (!profile) {
    console.log("❌ PROFILE NOT FOUND");
    redirect('/auth/login');
  }

  // -----------------------------
  // 3. GET USER PORTFOLIO
  //    IMPORTANT: portfolios table
  //    DOES NOT HAVE username column
  //
  //    Fetch by user_id only
  // -----------------------------
  const { data: portfolio, error: portfolioErr } = await supabase
    .from('portfolios')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  console.log("PORTFOLIO:", portfolio);
  console.log("PORTFOLIO ERROR:", portfolioErr);

  // NOTE:
  // We do NOT redirect here even if portfolio is null.
  // DashboardClient handles cases where no portfolio exists yet.

  return <DashboardClient profile={profile} portfolio={portfolio} />;
}
