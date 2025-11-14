import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import MinimalTheme from '@/components/themes/minimal-theme';
import ModernTheme from '@/components/themes/modern-theme';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

// ------------------------------------------------------
// METADATA
// ------------------------------------------------------
export async function generateMetadata({ params }: { params: { username: string } }) {
  const username = params.username;
  console.log("🟦 [METADATA] username:", username);

  const supabase = await createClient();

  // 1. Fetch profile first
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username.toLowerCase())
    .maybeSingle();

  if (!profile) {
    return {
      title: "User Not Found | Autofolio",
      description: "This portfolio does not exist.",
    };
  }

  // 2. Fetch user's latest portfolio
  const { data: portfolio } = await supabase
    .from("portfolios")
    .select("*")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return {
    title: profile.full_name || "Portfolio",
    description:
      portfolio?.summary ||
      `Portfolio of ${profile.full_name}`,
  };
}

// ------------------------------------------------------
// PUBLIC PORTFOLIO PAGE
// ------------------------------------------------------
export default async function PublicPortfolioPage({
  params,
  searchParams
}: {
  params: { username: string };
  searchParams: { [key: string]: string | undefined };
}) {
  const username = params.username;

  // DEBUG
  console.log("\n=========================================");
  console.log("🟩 PUBLIC PAGE LOADING FOR:", username);
  console.log("🟨 RAW searchParams:", searchParams);
  console.log("=========================================\n");

  // Correct preview detection
  const previewParam = searchParams?.preview;
  const isPreview = previewParam === "true";

  console.log("🟦 previewParam:", previewParam);
  console.log("🟦 isPreview:", isPreview);

  const supabase = await createClient();

  // Fetch profile
  const { data: profile, error: profileErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username.toLowerCase())
    .maybeSingle();

  console.log("🟨 PROFILE RESULT:", { profile, profileErr });

  if (!profile) {
    console.log("❌ Profile NOT found → notFound()");
    notFound();
  }

  // Fetch latest portfolio
  const { data: portfolio, error: portfolioErr } = await supabase
    .from("portfolios")
    .select("*")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  console.log("🟩 PORTFOLIO RESULT:", { portfolio, portfolioErr });

  if (!portfolio) {
    console.log("❌ No portfolio found → notFound()");
    notFound();
  }

  // 🚨 IMPORTANT FIX
  // Allow view if:
  //  1. portfolio is published
  //  2. OR preview mode is enabled (from dashboard)
  if (!portfolio.is_published && !isPreview) {
    console.log("🚫 BLOCKED: portfolio unpublished & not preview → notFound()");
    notFound();
  }

  console.log("✅ FINAL DECISION → USING PORTFOLIO:", portfolio.id);

  const ThemeComponent =
    portfolio.theme === "modern" ? ModernTheme : MinimalTheme;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <header className="border-b bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="p-2 bg-slate-900 dark:bg-slate-100 rounded-lg">
              <Sparkles className="h-4 w-4 text-white dark:text-slate-900" />
            </div>
            <span className="font-semibold text-sm">Powered by Autofolio</span>
          </Link>
        </div>
      </header>

      <main>
        <ThemeComponent portfolio={portfolio} preview={isPreview} />
      </main>
    </div>
  );
}
