// Minimal image metadata reader (JPEG EXIF, PNG text chunks, XMP, C2PA markers).
import { latin1 } from './fileBytes';

export interface ImageMeta {
  software?: string;
  make?: string;
  model?: string;
  dateTime?: string;
  dateTimeOriginal?: string;
  creatorTool?: string;
  hasExif: boolean;
  hasC2pa: boolean;
  /** C2PA or IPTC marker that says the image was made by a generative AI model. */
  aiGeneratedMarker: boolean;
  width?: number;
  height?: number;
}

function readExif(b: Uint8Array, start: number, len: number, meta: ImageMeta) {
  // start points at the TIFF header
  const le = b[start] === 0x49;
  const u16 = (o: number) => (le ? b[start + o] | (b[start + o + 1] << 8) : (b[start + o] << 8) | b[start + o + 1]);
  const u32 = (o: number) => (le ? (b[start + o] | (b[start + o + 1] << 8) | (b[start + o + 2] << 16)) + b[start + o + 3] * 0x1000000 : b[start + o] * 0x1000000 + ((b[start + o + 1] << 16) | (b[start + o + 2] << 8) | b[start + o + 3]));
  const str = (o: number, n: number) => latin1(b.subarray(start + o, start + o + n)).replace(/\0+$/, '').trim();
  const readIfd = (off: number, depth: number) => {
    if (off <= 0 || off + 2 > len || depth > 2) return;
    const n = u16(off);
    for (let i = 0; i < n && off + 2 + i * 12 + 12 <= len; i++) {
      const e = off + 2 + i * 12;
      const tag = u16(e), type = u16(e + 2), count = u32(e + 4);
      const valOff = count > 4 ? u32(e + 8) : e + 8;
      const ascii = () => (type === 2 && valOff + count <= len ? str(valOff, count) : undefined);
      if (tag === 0x0131) meta.software = ascii();
      else if (tag === 0x010f) meta.make = ascii();
      else if (tag === 0x0110) meta.model = ascii();
      else if (tag === 0x0132) meta.dateTime = ascii();
      else if (tag === 0x9003) meta.dateTimeOriginal = ascii();
      else if (tag === 0x8769) readIfd(u32(e + 8), depth + 1);
    }
  };
  if (u16(2) !== 42) return;
  meta.hasExif = true;
  readIfd(u32(4), 0);
}

export function readImageMeta(b: Uint8Array): ImageMeta {
  const meta: ImageMeta = { hasExif: false, hasC2pa: false, aiGeneratedMarker: false };
  if (b[0] === 0xff && b[1] === 0xd8) {
    let p = 2;
    while (p + 4 < b.length && b[p] === 0xff) {
      const marker = b[p + 1];
      if (marker === 0xda || marker === 0xd9) break;
      const len = (b[p + 2] << 8) | b[p + 3];
      if (marker === 0xe1 && latin1(b.subarray(p + 4, p + 10)) === 'Exif\0\0') readExif(b, p + 10, len - 8, meta);
      if (marker >= 0xc0 && marker <= 0xc3) { meta.height = (b[p + 5] << 8) | b[p + 6]; meta.width = (b[p + 7] << 8) | b[p + 8]; }
      p += 2 + len;
    }
  } else if (b[0] === 0x89 && b[1] === 0x50) {
    let p = 8;
    while (p + 12 <= b.length) {
      const len = ((b[p] << 24) >>> 0) + ((b[p + 1] << 16) | (b[p + 2] << 8) | b[p + 3]);
      const type = latin1(b.subarray(p + 4, p + 8));
      const data = b.subarray(p + 8, p + 8 + len);
      if (type === 'IHDR') { meta.width = (data[0] << 24) | (data[1] << 16) | (data[2] << 8) | data[3]; meta.height = (data[4] << 24) | (data[5] << 16) | (data[6] << 8) | data[7]; }
      if (type === 'tEXt' || type === 'iTXt') {
        const s = latin1(data);
        const [key, ...rest] = s.split('\0');
        const val = rest.filter(Boolean).pop() || '';
        if (/^software$/i.test(key)) meta.software = val.trim();
        if (/^creation time$/i.test(key)) meta.dateTime = val.trim();
      }
      if (type === 'eXIf') readExif(b, p + 8, len, meta);
      if (type === 'IEND') break;
      p += 12 + len;
    }
  }
  const raw = latin1(b);
  const ct = raw.match(/CreatorTool(?:="|>)([^"<]{1,120})/);
  if (ct) meta.creatorTool = ct[1].trim();
  meta.hasC2pa = /jumb|c2pa/i.test(raw.slice(0, 200000)) && /c2pa/.test(raw);
  meta.aiGeneratedMarker = /trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia/.test(raw);
  return meta;
}
