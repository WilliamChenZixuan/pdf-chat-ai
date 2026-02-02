export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import OpenAI from "openai";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

// ✅ Must be a STRING path, even when worker is disabled
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "pdfjs-dist/legacy/build/pdf.worker.mjs";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const question = formData.get("question");

    if (!file) {
      return Response.json({ reply: "No PDF uploaded ❌" }, { status: 400 });
    }

    if (!question) {
      return Response.json({ reply: "No question provided ❌" }, { status: 400 });
    }

    const buffer = new Uint8Array(await file.arrayBuffer());

    const pdf = await pdfjsLib.getDocument({
      data: buffer,
      disableWorker: true,
    }).promise;

    let text = "";

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      text += content.items.map(item => item.str).join(" ") + "\n";
    }

    console.log("OPENAI KEY EXISTS:", !!process.env.OPENAI_API_KEY);

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.responses.create({
      model: "gpt-5",
      input: `Answer ONLY from the PDF below.

PDF CONTENT:
${text}

QUESTION:
${question}`,
    });

    return Response.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error("PDF CHAT ERROR:", error);
    return Response.json(
      { reply: "PDF processing failed ❌" },
      { status: 500 }
    );
  }
}
