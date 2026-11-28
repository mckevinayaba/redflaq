// Low-level file inspection. Pure functions over bytes, no network.

export type SniffedType = 'pdf' | 'jpeg' | 'png' | 'webp' | 'heic' | 'gif' | 'unknown';

export function sniffType(b: Uint8Array): SniffedType {
  const s = (i: number, str: string) => [...str].every((c, k) => b[i + k] === c.charCodeAt(0));
  // PDF header may be preceded by junk within the first 1024 bytes.
  const head = latin1(b.subarray(0, 1024));
  if (head.includes('%PDF-')) return 'pdf';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  if (b[0] === 0x89 && s(1, 'PNG')) return 'png';
  if (s(0, 'RIFF') && s(8, 'WEBP')) return 'webp';
  if (s(4, 'ftyp') && /heic|heix|mif1|msf1|hevc/.test(latin1(b.subarray(8, 12)))) return 'heic';
  if (s(0, 'GIF8')) return 'gif';
  return 'unknown';
}

export function typeFromName(name: string): SniffedType {
  const ext = name.toLowerCase().split('.').pop() || '';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'jpg' || ext === 'jpeg') return 'jpeg';
  if (ext === 'png') return 'png';
  if (ext === 'webp') return 'webp';
  if (ext === 'heic' || ext === 'heif') return 'heic';
  if (ext === 'gif') return 'gif';
  return 'unknown';
}

export const TYPE_LABEL: Record<SniffedType, string> = { pdf: 'PDF', jpeg: 'JPEG image', png: 'PNG image', webp: 'WEBP image', heic: 'HEIC photo', gif: 'GIF image', unknown: 'Unknown' };

export function latin1(b: Uint8Array): string {
  let out = '';
  const CH = 0x8000;
  for (let i = 0; i < b.length; i += CH) out += String.fromCharCode.apply(null, Array.from(b.subarray(i, i + CH)));
  return out;
}

export async function sha256(b: Uint8Array): Promise<string> {
  const buf = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
  const d = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, '0')).join('');
}

export interface PdfStructure {
  eofCount: number;
  linearized: boolean;
  /** Number of times the file was saved again on top of the original (incremental updates). */
  incrementalUpdates: number;
  hasSignature: boolean;
  hasJavascript: boolean;
  hasForm: boolean;
  /** Trailer /ID pair. A changed second ID means the file was saved again after first creation. */
  idPair?: [string, string];
  encrypted: boolean;
}

export function pdfStructure(b: Uint8Array): PdfStructure {
  const raw = latin1(b);
  const eofCount = (raw.match(/%%EOF/g) || []).length;
  const linearized = /\/Linearized\s/.test(raw.slice(0, 2048));
  const hasSignature = /\/ByteRange\s*\[/.test(raw) && /\/Type\s*\/Sig\b|\/FT\s*\/Sig\b/.test(raw);
  const incrementalUpdates = Math.max(0, eofCount - 1 - (linearized ? 1 : 0));
  const ids = [...raw.matchAll(/\/ID\s*\[\s*<([0-9A-Fa-f]*)>\s*<([0-9A-Fa-f]*)>\s*\]/g)];
  const last = ids[ids.length - 1];
  return {
    eofCount,
    linearized,
    incrementalUpdates,
    hasSignature,
    hasJavascript: /\/JavaScript\b|\/JS\s*[(<]/.test(raw),
    hasForm: /\/AcroForm\b/.test(raw),
    idPair: last ? [last[1].toLowerCase(), last[2].toLowerCase()] : undefined,
    encrypted: /\/Encrypt\s+\d+\s+\d+\s+R|\/Encrypt\s*<</.test(raw),
  };
}

/** Parses PDF dates such as D:20261120103000+02'00'. */
export function parsePdfDate(v: unknown): Date | null {
  if (typeof v !== 'string') return null;
  const m = v.match(/(?:D:)?(\d{4})(\d{2})?(\d{2})?(\d{2})?(\d{2})?(\d{2})?([Zz+-])?(\d{2})?'?(\d{2})?/);
  if (!m) return null;
  const [, y, mo = '01', d = '01', h = '00', mi = '00', s = '00', sign, oh = '00', om = '00'] = m;
  let t = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s);
  if (sign === '+' || sign === '-') t -= (sign === '+' ? 1 : -1) * (+oh * 60 + +om) * 60000;
  const dt = new Date(t);
  return isNaN(dt.getTime()) ? null : dt;
}
