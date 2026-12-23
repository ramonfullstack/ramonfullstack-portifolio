import { linesFromPdfItems, type PdfTextItem } from "@/lib/linkedin/parse";

type PdfModule = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (input: { data: Uint8Array }) => {
    promise: Promise<PdfDocument>;
  };
};

type PdfDocument = {
  numPages: number;
  getPage: (
    pageNumber: number,
  ) => Promise<{ getTextContent: () => Promise<{ items: PdfTextItem[] }> }>;
};

/** Extracts profile text in the browser with the PDF.js build already used by the labs. */
export async function extractPdfText(data: ArrayBuffer): Promise<string> {
  if (data.byteLength > 12_000_000)
    throw new Error("PDF acima de 12 MB. Envie o Positions.csv.");
  const pdfjs = (await import("pdfjs-dist")) as unknown as PdfModule;
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(data) }).promise;
  if (pdf.numPages > 40) throw new Error("PDF acima de 40 páginas.");
  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    pages.push(linesFromPdfItems(content.items).join("\n"));
  }
  return pages.join("\n");
}
