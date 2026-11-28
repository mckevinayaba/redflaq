// @vitest-environment node
// RedFlaq Document Check evaluation. Runs the real engine over the synthetic fixture set and prints a results table.
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { inspectDocument } from './inspect';
import { readPdfWith } from './readPdfWith';
import { parsePdfDate, pdfStructure, sniffType } from './fileBytes';
import { findDates, findLabelledAmounts, normaliseAmount } from './textChecks';
import { ZA } from './countryPacks';
import type { AssessmentState, DocumentReport, PdfReader } from './types';

const DIR = join(__dirname, 'fixtures');
const NOW = new Date('2026-11-28T10:00:00+02:00');
const readPdf: PdfReader = (b) => readPdfWith(pdfjs, b);

interface Case { file: string; truth: 'genuine' | 'tampered' | 'unreadable'; expected: AssessmentState; category: string; note: string; input: { expectedAmount?: string; expectedName?: string } }
const cases: Case[] = JSON.parse(readFileSync(join(DIR, 'manifest.json'), 'utf8'));
const results: { c: Case; r: DocumentReport }[] = [];

describe('helpers', () => {
  it('parses PDF dates with time zones', () => { expect(parsePdfDate("D:20261127101403+02'00'")?.toISOString()).toBe('2026-11-27T08:14:03.000Z'); });
  it('reads day-first and written dates', () => {
    const d = findDates('Date: 02/12/2026 and 14 March 2026 and 2026-11-01').map((x) => x.date.toISOString().slice(0, 10));
    expect(d).toEqual(expect.arrayContaining(['2026-12-02', '2026-03-14', '2026-11-01']));
  });
  it('normalises SA and European amounts', () => { expect(normaliseAmount('6,500.00')).toBe(6500); expect(normaliseAmount('6 500,00')).toBe(6500); expect(normaliseAmount('6500')).toBe(6500); });
  it('ignores fees when comparing payment amounts', () => { expect(findLabelledAmounts('Amount: R6,500.00\nFee: R7.50', ZA)).toEqual([6500]); });
  it('detects file types from content, not the name', () => { expect(sniffType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe('jpeg'); });
  it('counts incremental updates', () => { expect(pdfStructure(new TextEncoder().encode('%PDF-1.7\n...%%EOF\n...%%EOF\n')).incrementalUpdates).toBe(1); });
});

describe('Document Check evaluation set', () => {
  beforeAll(async () => {
    for (const c of cases) {
      const bytes = new Uint8Array(readFileSync(join(DIR, c.file)));
      results.push({ c, r: await inspectDocument({ bytes, fileName: c.file, now: NOW, ...c.input }, readPdf) });
    }
  });

  for (const c of cases) {
    it(`${c.file} -> ${c.expected}`, () => {
      const { r } = results.find((x) => x.c.file === c.file)!;
      expect(r.state, `${c.note}\n${r.noticed.map((n) => `[${n.severity}] ${n.id}: ${n.evidence ?? ''}`).join('\n')}`).toBe(c.expected);
    });
  }

  it('never stops on an editor name alone (constitution 9.4)', () => {
    const canva = results.find((x) => x.c.file === 'pop_canva.pdf')!.r;
    expect(canva.state).not.toBe('stop');
  });

  it('always lists the payment unknown and the banking-app step on payment documents', () => {
    for (const { r } of results.filter((x) => x.r.kind === 'proof_of_payment')) {
      expect(r.unknown.join(' ')).toMatch(/money has actually arrived/);
      expect(r.nextSteps.join(' ')).toMatch(/banking app/);
    }
  });

  it('never treats an address as proof of residency (constitution 9.5)', () => {
    for (const { r } of results.filter((x) => x.r.kind === 'proof_of_residence')) expect(r.unknown.join(' ')).toMatch(/actually lives at this address/);
  });

  it('labels every report as a preliminary inspection, not AI', () => {
    for (const { r } of results) expect(r.engineLabel).toMatch(/Preliminary file inspection/);
  });

  afterAll(() => {
    if (!results.length) return;
    const flagged = (s: AssessmentState) => s === 'stop' || s === 'pause';
    const tampered = results.filter((x) => x.c.truth === 'tampered');
    const genuine = results.filter((x) => x.c.truth === 'genuine');
    const unreadable = results.filter((x) => x.c.truth === 'unreadable');
    const caught = tampered.filter((x) => flagged(x.r.state));
    const falseAlarms = genuine.filter((x) => flagged(x.r.state));
    const honestUnreadable = unreadable.filter((x) => x.r.state === 'insufficient');
    const lines = [
      '# Document Check evaluation results',
      '',
      `Run on ${NOW.toISOString().slice(0, 10)} against ${results.length} synthetic documents. These are documents we generated, not real fraud cases.`,
      '',
      `- Fakes caught (Stop or Pause): ${caught.length} of ${tampered.length}`,
      `- Genuine documents wrongly flagged: ${falseAlarms.length} of ${genuine.length}`,
      `- Unreadable files honestly marked "Insufficient information": ${honestUnreadable.length} of ${unreadable.length}`,
      '',
      '| File | Category | Truth | Result | Main reason |',
      '|---|---|---|---|---|',
      ...results.map(({ c, r }) => `| ${c.file} | ${c.category} | ${c.truth} | ${r.stateLabel} | ${(r.noticed.find((n) => n.severity !== 'info') ?? r.noticed[0])?.id ?? '-'} |`),
    ];
    writeFileSync(join(__dirname, 'EVALUATION_RESULTS.md'), lines.join('\n') + '\n');
    console.log('\n' + lines.join('\n'));
  });
});
