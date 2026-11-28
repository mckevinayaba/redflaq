// Shared pdf.js reader. The pdf.js module is passed in so the browser and the tests can use different builds.
import type { PdfInfo } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function readPdfWith(pdfjs: any, bytes: Uint8Array, maxPages = 5): Promise<PdfInfo> {
  const doc = await pdfjs.getDocument({ data: bytes.slice(), isEvalSupported: false, disableFontFace: true, useSystemFonts: false, verbosity: 0 }).promise;
  try {
    const meta = await doc.getMetadata().catch(() => ({ info: {}, metadata: null }));
    let xmp: string | null = null;
    try { xmp = meta.metadata ? JSON.stringify(meta.metadata.getAll?.() ?? {}) + (meta.metadata.getRaw?.() ?? '') : null; } catch { xmp = null; }
    const parts: string[] = [];
    for (let i = 1; i <= Math.min(doc.numPages, maxPages); i++) {
      const page = await doc.getPage(i);
      const tc = await page.getTextContent();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      parts.push(tc.items.map((it: any) => (it.str ?? '') + (it.hasEOL ? '\n' : ' ')).join(''));
    }
    return { info: (meta.info ?? {}) as Record<string, unknown>, xmp, text: parts.join('\n'), pages: doc.numPages };
  } finally { await doc.destroy(); }
}
