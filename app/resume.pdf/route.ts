import { createElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { ResumePDF } from "@/lib/cv/ResumePDF";
import { getResumeData } from "@/lib/content";

export const dynamic = "force-static";

export async function GET() {
  const resumeData = await getResumeData();
  const documentElement = createElement(ResumePDF, {
    data: resumeData,
  }) as unknown as Parameters<typeof renderToBuffer>[0];
  const pdfBuffer = await renderToBuffer(documentElement);
  const pdfBytes = new Uint8Array(pdfBuffer.length);
  pdfBytes.set(pdfBuffer);

  const filename = `${resumeData.name.replace(/\s+/g, "_")}_Resume.pdf`;

  return new Response(pdfBytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600, s-maxage=31536000, stale-while-revalidate=604800",
    },
  });
}
