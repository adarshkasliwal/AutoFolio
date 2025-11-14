import { NextRequest, NextResponse } from "next/server";
import { generatePortfolioFromResume } from "@/lib/ai/gemini";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs"; // run this API on Node runtime

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // get current logged-in user
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { resumeText } = await request.json();

    if (!resumeText || resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: "Resume text is too short or empty" },
        { status: 400 }
      );
    }

    // 1️⃣ generate portfolio content with Gemini
    const portfolioData = await generatePortfolioFromResume(resumeText);

    console.log("👤 user.id:", user.id);
    console.log("🧠 Gemini output:", portfolioData);

    // 2️⃣ insert new portfolio row
    const { data: insertedRow, error: insertError } = await supabase
      .from("portfolios")
      .insert([
        {
          user_id: user.id,
          name: portfolioData.name || "",
          title: portfolioData.title || "",
          summary: portfolioData.summary || "",
          skills: portfolioData.skills || [],
          experience: portfolioData.experience || [],
          education: portfolioData.education || [],
          projects: portfolioData.projects || [],
          contact_email: portfolioData.contactEmail || user.email,
          theme: "minimal",
          is_published: false,
        },
      ])
      .select()
      .single();

    if (insertError) {
      console.error("❌ insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save portfolio" },
        { status: 500 }
      );
    }

    // 3️⃣ return portfolio to client
    return NextResponse.json({
      success: true,
      portfolio: insertedRow,
      message: "Portfolio generated and saved successfully",
    });
  } catch (err: any) {
    console.error("❌ route error:", err);
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}
