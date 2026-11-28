// Text-level checks: document kind, dates, amounts, wording.
import type { DocKind } from './types';
import type { CountryPack } from './countryPacks';

const KIND_RULES: [DocKind, RegExp[]][] = [
  ['proof_of_payment', [/proof of payment/i, /payment (?:confirmation|notification|advice)/i, /transfer (?:confirmation|successful)/i, /\bbeneficiary\b/i, /\beft\b/i, /immediate payment/i, /payshap/i, /transaction (?:successful|reference)/i, /amount paid/i]],
  ['proof_of_residence', [/proof of (?:residence|address)/i, /confirmation of (?:residence|address)/i, /municipal/i, /rates and taxes/i, /utility/i, /electricity/i, /water and sanitation/i, /lease agreement/i, /residential address/i, /affidavit/i]],
  ['bank_statement', [/statement period/i, /opening balance/i, /closing balance/i, /bank statement/i]],
  ['payslip', [/payslip|pay slip/i, /gross (?:pay|salary)/i, /net pay/i, /\bpaye\b/i, /\buif\b/i]],
  ['invoice', [/\binvoice\b/i, /tax invoice/i, /amount due/i, /\bvat\b/i]],
];

export function classifyKind(text: string, fileName = ''): DocKind {
  const hay = `${text}\n${fileName.replace(/[_-]/g, ' ')}`;
  // Score each kind against the combined text + filename.
  // Invoices often contain billing addresses which inflate proof_of_residence scores,
  // so when the filename strongly suggests an invoice we add a tie-breaking bonus.
  let best: DocKind = 'unknown', bestScore = 0;
  for (const [kind, rules] of KIND_RULES) {
    let score = rules.reduce((n, r) => n + (r.test(hay) ? 1 : 0), 0);
    if (kind === 'invoice' && /\binvoice\b/i.test(fileName)) score += 2;
    if (score > bestScore) { best = kind; bestScore = score; }
  }
  return best;
}

const MONTHS: Record<string, number> = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };
const MONTH_RE = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';

export interface FoundDate { date: Date; raw: string; context: string; }

const mk = (y: number, m: number, d: number) => {
  if (y < 1990 || y > 2100 || m < 0 || m > 11 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m, d, 12));
  return dt.getUTCDate() === d ? dt : null;
};

export function findDates(text: string): FoundDate[] {
  const out: FoundDate[] = [];
  const push = (dt: Date | null, m: RegExpExecArray) => { if (dt) out.push({ date: dt, raw: m[0], context: text.slice(Math.max(0, m.index - 30), m.index).toLowerCase() }); };
  let m: RegExpExecArray | null;
  const iso = /\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b/g;
  while ((m = iso.exec(text))) push(mk(+m[1], +m[2] - 1, +m[3]), m);
  const dmy = /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})\b/g; // day first, as used in most of Africa and Europe
  while ((m = dmy.exec(text))) push(mk(+m[3], +m[2] - 1, +m[1]), m);
  const dMonY = new RegExp(String.raw`\b(\d{1,2})(?:st|nd|rd|th)?\s+${MONTH_RE}\.?,?\s+(\d{4})\b`, 'gi');
  while ((m = dMonY.exec(text))) push(mk(+m[3], MONTHS[m[2].slice(0, 4).toLowerCase()] ?? MONTHS[m[2].slice(0, 3).toLowerCase()], +m[1]), m);
  const monDY = new RegExp(String.raw`\b${MONTH_RE}\.?\s+(\d{1,2}),?\s+(\d{4})\b`, 'gi');
  while ((m = monDY.exec(text))) push(mk(+m[3], MONTHS[m[1].slice(0, 4).toLowerCase()] ?? MONTHS[m[1].slice(0, 3).toLowerCase()], +m[2]), m);
  return out;
}

/** Dates labelled as due, expiry or validity are expected to be in the future. */
export const isForwardLabel = (ctx: string) => /(due|expir|valid|until|next|before|by)\W*[a-z ]{0,12}$/.test(ctx);

export function normaliseAmount(s: string): number | null {
  let t = s.replace(/[\s\u00a0]/g, '');
  if (/,\d{2}$/.test(t) && !/\.\d{2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.');
  else t = t.replace(/,/g, '');
  const n = parseFloat(t);
  return isNaN(n) ? null : Math.round(n * 100) / 100;
}

export function findAmounts(text: string, pack: CountryPack): number[] {
  const out: number[] = [];
  for (const re of pack.currencyPatterns) {
    for (const m of text.matchAll(new RegExp(re.source, re.flags))) { const n = normaliseAmount(m[1]); if (n !== null && n > 0) out.push(n); }
  }
  return out;
}

/** Amounts explicitly labelled as the payment amount. Fees and balances are excluded. */
export function findLabelledAmounts(text: string, pack: CountryPack): number[] {
  const out: number[] = [];
  const re = /(?:amount(?: paid| transferred| sent)?|payment amount|total paid)\s*[:-]?\s*([^\n]{0,24})/gi;
  for (const m of text.matchAll(re)) {
    const prefix = text.slice(Math.max(0, m.index! - 12), m.index!).toLowerCase();
    if (/fee|balance|available|due/.test(prefix)) continue;
    const a = findAmounts(m[1], pack);
    if (a.length) out.push(a[0]);
  }
  return out;
}

export const PENDING_RE = /\b(pending|scheduled|future[- ]dated|post[- ]dated|processing|in progress|will reflect|may take up to|awaiting (?:clearance|approval)|not yet (?:cleared|processed)|subject to clearance)\b/i;

export function hasReference(text: string): boolean {
  return /\b(?:reference|ref(?:erence)? (?:no|number)|transaction id|trace (?:id|no)|ref)\s*[:#.]?\s*[A-Z0-9-]{4,}/i.test(text);
}

export function findBanks(text: string, pack: CountryPack): string[] {
  return pack.banks.filter((b) => new RegExp(String.raw`\b${b.replace(/\s+/g, '\\s+')}\b`, 'i').test(text));
}
