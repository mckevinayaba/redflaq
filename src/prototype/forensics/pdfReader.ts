// Browser PDF reader. pdf.js is loaded only when someone checks a PDF, to keep the app fast.
import type { PdfReader } from './types';
import { readPdfWith } from './readPdfWith';

export const browserPdfReader: PdfReader = async (bytes) => {
  const [pdfjs, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return readPdfWith(pdfjs, bytes);
};
