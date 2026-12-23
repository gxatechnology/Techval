import fs from "node:fs";
import path from "node:path";

export interface BrochureFileInfo {
  sizeBytes: number;
  sizeFormatted: string;
}

/**
 * Automatically reads the actual brochure PDF file size from disk
 * so displayed metadata always matches the committed PDF byte count.
 */
export function getBrochureFileInfo(): BrochureFileInfo {
  const pdfPath = path.join(
    process.cwd(),
    "public",
    "assets",
    "brochures",
    "techval-corporate-brochure.pdf"
  );
  const stats = fs.statSync(pdfPath);
  const sizeBytes = stats.size;
  const mb = sizeBytes / (1024 * 1024);
  return {
    sizeBytes,
    sizeFormatted: `${mb.toFixed(2)} MB`,
  };
}
