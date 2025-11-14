// app/api/parse-resume/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromPDF, validatePDF } from '@/lib/pdf/parser';

export async function POST(request: NextRequest) {
  console.log("🟦 API HIT: /api/parse-resume");

  try {
    const formData = await request.formData();
    console.log("🟩 formData received:", formData);

    const file = formData.get("file") as File;
    console.log("🟩 File object:", file);

    if (!file) {
      console.log("❌ No file in formData");
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    console.log("📄 File details:", {
      name: file.name,
      type: file.type,
      size: file.size,
    });

    const validation = validatePDF(file);
    console.log("🟦 Validation result:", validation);

    if (!validation.valid) {
      console.log("❌ Validation failed");
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    console.log("🔄 Converting file to arrayBuffer...");
    const arrayBuffer = await file.arrayBuffer();

    console.log("🔄 Creating Node Buffer...");
    const buffer = Buffer.from(arrayBuffer);
    console.log("📦 Buffer created. Size:", buffer.length);

    console.log("🔍 Calling extractTextFromPDF...");
    const text = await extractTextFromPDF(buffer);

    console.log("✅ PDF text extracted. Length:", text.length);

    return NextResponse.json(
      {
        success: true,
        text,
        fileName: file.name,
        size: file.size,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.log("❌ API ERROR OCCURRED");
    console.log("🟥 ERROR MESSAGE:", error.message);
    console.log("🟥 ERROR STACK:", error.stack);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
        stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
