// lib/pdf/parser.ts
import pdf from "pdf-parse";

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    console.log("📘 extractTextFromPDF() started with buffer size:", buffer.length);

    const result = await pdf(buffer);

    const text = result.text?.trim() || "";

    if (!text) {
      throw new Error("No readable text found in PDF");
    }

    console.log("📗 extractTextFromPDF(): extracted text length:", text.length);
    return text;

  } catch (err: any) {
    console.error("🟥 PDF parsing error:", err.message);
    throw new Error("Failed to extract text from PDF");
  }
}

export function validatePDF(file: File): { valid: boolean; error?: string } {
  if (!file.type.includes("pdf")) {
    return { valid: false, error: "File must be a PDF" };
  }
  if (file.size === 0) {
    return { valid: false, error: "File is empty" };
  }
  if (file.size > 10 * 1024 * 1024) {
    return { valid: false, error: "PDF must be < 10MB" };
  }
  return { valid: true };
}
