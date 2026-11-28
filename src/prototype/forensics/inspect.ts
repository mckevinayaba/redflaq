// RedFlaq Document Check engine. Runs fully on the device: the file is never uploaded.
// Produces a constitution-compliant Evidence Card. This is a preliminary file inspection, not AI analysis.
import { DOC_KIND_LABEL, STATE_LABEL, type AssessmentState, type CheckInput, type DocKind, type DocumentReport, type Finding, type PdfInfo, type PdfReader } from './types';
import { parsePdfDate, pdfStructure, sha256, sniffType, typeFromName, TYPE_LABEL } from './fileBytes';
import { readImageMeta } from './imageMeta';
import { detectTools } from './editors';
import { classifyKind, findAmounts, findBanks, findDates, findLabelledAmounts, hasReference, isForwardLabel, normaliseAmount, PENDING_RE } from './textChecks';
import { ZA, type CountryPack } from './countryPacks';

export const ENGINE_LABEL = 'Preliminary file inspection on this device. Not an AI analysis.';
const DAY = 86400000;
const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
const money = (n: number) => n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export async function inspectDocument(input: CheckInput, readPdf: PdfReader, pack: CountryPack = ZA): Promise<DocumentReport> {
  const { bytes, fileName } = input;
  const now = input.now ?? new Date();
  const f: Finding[] = [];
  const verified: string[] = [];
  const add = (x: Finding) => f.push(x);
  const sniffed = sniffType(bytes);
  const named = typeFromName(fileName);
  const hash = await sha256(bytes);
  let pdf: PdfInfo | null = null;
  let readable = false;
  let text = '';
  let metadataSeen = false;
  let pdfFailed = false;

  // 1. File type
  if (sniffed === 'unknown') {
    add({ id: 'type_unknown', severity: 'info', method: 'file_type', text: 'We could not recognise this file format.' });
  } else if (named !== 'unknown' && named !== sniffed) {
    add({ id: 'type_mismatch', severity: 'strong', method: 'file_type', text: `The file is named as a ${TYPE_LABEL[named]} but it is actually a ${TYPE_LABEL[sniffed]}. Genuine bank and municipal systems do not do this. It usually means the file was renamed by hand.`, evidence: `name: ${fileName}, content: ${TYPE_LABEL[sniffed]}` });
  } else {
    verified.push(`The file really is a ${TYPE_LABEL[sniffed]}, as its name says.`);
  }
  verified.push(`We recorded a unique fingerprint of this exact file (SHA-256), so you can prove later which file you checked.`);

  // 2. PDF inspection
  if (sniffed === 'pdf') {
    const st = pdfStructure(bytes);
    try { pdf = await readPdf(bytes); } catch (e) { pdfFailed = true; if (/password/i.test(String(e))) st.encrypted = true; }
    if (st.encrypted && (!pdf || pdfFailed)) {
      add({ id: 'encrypted', severity: 'info', method: 'pdf_structure', text: 'This PDF is password protected, so we could not look inside it.' });
    }
    if (pdf) {
      readable = true;
      text = pdf.text || '';
      const info = pdf.info as Record<string, string | undefined>;
      const xmpTool = pdf.xmp?.match(/CreatorTool(?:="|>)([^"<]{1,160})/)?.[1];
      const xmpAgents = [...(pdf.xmp?.matchAll(/softwareAgent(?:="|>)([^"<]{1,160})/g) || [])].map((m) => m[1]).join('; ');
      const fields = { Producer: info.Producer, Creator: info.Creator, CreatorTool: xmpTool, History: xmpAgents || undefined };
      metadataSeen = Object.values(fields).some(Boolean) || !!info.CreationDate;
      const tools = detectTools(fields);
      const created = parsePdfDate(info.CreationDate);
      const modified = parsePdfDate(info.ModDate);
      const savedAgain = st.incrementalUpdates > 0 && !st.hasSignature;
      const modLater = !!(created && modified && modified.getTime() - created.getTime() > 120000);
      const editEvidence: string[] = [];
      if (savedAgain) editEvidence.push(`${st.incrementalUpdates} later save${st.incrementalUpdates > 1 ? 's' : ''} layered on top of the original`);
      if (modLater) editEvidence.push(`created ${fmtDate(created!)}, changed ${fmtDate(modified!)}`);
      const idChanged = !!(st.idPair && st.idPair[0] && st.idPair[1] && st.idPair[0] !== st.idPair[1]);
      if (idChanged) editEvidence.push('the file ID changed after first save');
      const editing = tools.filter((t) => t.category !== 'pdf_tool');
      const kindGuess = input.claimedKind ?? classifyKind(text, fileName);
      const issuerKind = kindGuess === 'proof_of_payment' || kindGuess === 'bank_statement' || kindGuess === 'payslip';

      for (const t of tools) {
        if (t.category === 'ai_generator') add({ id: 'ai_tool', severity: 'strong', method: 'pdf_metadata', text: `The file metadata names ${t.name}. Banks, payroll systems and institutions do not produce documents with AI image generators.`, evidence: `${t.field}: ${t.value}` });
        else if (t.category === 'design' || t.category === 'pdf_editor') add({ id: `tool_${t.name}`, severity: 'medium', method: 'pdf_metadata', text: `This file was saved with ${t.name}, a ${t.category === 'design' ? 'design' : 'PDF editing'} tool. Banks, payroll systems and institutions do not normally issue documents from tools like this. People also use them innocently, for example to compress or merge files, so this alone does not mean the document is fake.`, evidence: `${t.field}: ${t.value}` });
        else if (t.category === 'office') add({ id: `tool_${t.name}`, severity: issuerKind ? 'medium' : 'info', method: 'pdf_metadata', text: issuerKind ? `This file was made with ${t.name}, a word processor. Bank and payroll systems normally generate these documents directly, not in a word processor.` : `This file was made with ${t.name}. That is common for letters, leases, invoices and other documents prepared by hand.`, evidence: `${t.field}: ${t.value}` });
        else add({ id: 'tool_acrobat', severity: 'info', method: 'pdf_metadata', text: `The file was handled in ${t.name}. This is common and is not a warning on its own.`, evidence: `${t.field}: ${t.value}` });
      }
      if (editEvidence.length && editing.length) {
        // Fold the separate editor observations into this one finding so the card does not repeat itself.
        for (let i = f.length - 1; i >= 0; i--) if (editing.some((t) => f[i].id === `tool_${t.name}`)) f.splice(i, 1);
        add({ id: 'edited_with_tool', severity: 'strong', method: 'pdf_structure', text: `This file was changed after it was first created, and the change was made with ${editing.map((t) => t.name).join(' and ')}. Genuine documents from banks, payroll systems and institutions are not normally edited after they are issued. People sometimes use these tools innocently, so confirm before you accuse anyone.`, evidence: `${editEvidence.join('; ')}; ${editing.map((t) => `${t.field}: ${t.value}`).join('; ')}` });
      } else if (savedAgain || modLater) {
        add({ id: 'edited_after_creation', severity: 'medium', method: 'pdf_structure', text: 'This file was changed after it was first created. That can be innocent (for example adding a note or a signature), but genuine payment and statement documents are usually left untouched.', evidence: editEvidence.join('; ') });
      } else if (idChanged) {
        add({ id: 'id_changed', severity: 'info', method: 'pdf_structure', text: 'The file was saved more than once. This is common and is not a warning on its own.' });
      }
      if (st.hasSignature) add({ id: 'signed', severity: 'info', method: 'pdf_structure', text: 'The file contains a digital signature. We detected it but could not check that it is valid. Open it in Adobe Acrobat Reader to see the signature status.' });
      if (st.hasJavascript) add({ id: 'javascript', severity: 'medium', method: 'pdf_structure', text: 'The file contains embedded scripts. Bank and municipal documents do not need scripts. Do not open it in a full PDF reader until you have checked the sender.' });
      if (created && created.getTime() > now.getTime() + DAY) add({ id: 'created_future', severity: 'strong', method: 'pdf_metadata', text: `The file says it was created on ${fmtDate(created)}, which is in the future. Real systems do not do this; the device clock or the file was manipulated.`, evidence: String(info.CreationDate) });
      if (!metadataSeen) add({ id: 'no_metadata', severity: 'info', method: 'pdf_metadata', text: 'The file has no information about the software that made it. Some systems strip this, and so do some people who edit files.' });
      else if (!tools.length && (info.Producer || info.Creator)) add({ id: 'producer', severity: 'info', method: 'pdf_metadata', text: `The file was produced by "${info.Producer || info.Creator}". We do not hold a list of the exact software each bank or municipality uses, so this was not confirmed as genuine.`, evidence: `Producer: ${info.Producer ?? '-'}; Creator: ${info.Creator ?? '-'}` });
    }
  }

  // 3. Image inspection
  const isImage = ['jpeg', 'png', 'webp', 'heic', 'gif'].includes(sniffed);
  if (isImage) {
    const m = readImageMeta(bytes);
    readable = true;
    metadataSeen = m.hasExif || !!m.software || !!m.creatorTool;
    const tools = detectTools({ Software: m.software, CreatorTool: m.creatorTool });
    for (const t of tools) {
      if (t.category === 'ai_generator') add({ id: 'ai_tool', severity: 'strong', method: 'image_metadata', text: `The image metadata names ${t.name}. A real screenshot or bank document is not made by an AI generator.`, evidence: `${t.field}: ${t.value}` });
      else add({ id: `tool_${t.name}`, severity: 'medium', method: 'image_metadata', text: `This image was last saved with ${t.name}. Screenshots straight from a phone do not normally carry an editing tool's name. People also use editors innocently, for example to crop, so this alone does not mean it is fake.`, evidence: `${t.field}: ${t.value}` });
    }
    if (m.aiGeneratedMarker) add({ id: 'ai_marker', severity: 'strong', method: 'provenance', text: 'The image carries a content credential that says it was made or altered with generative AI.' });
    else if (m.hasC2pa) add({ id: 'c2pa', severity: 'info', method: 'provenance', text: 'The image carries content credentials (C2PA). We detected them but did not validate them yet.' });
    if (m.dateTime && /^\d{4}:\d{2}:\d{2}/.test(m.dateTime)) {
      const d = new Date(m.dateTime.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3').replace(' ', 'T') + 'Z');
      if (!isNaN(d.getTime()) && d.getTime() > now.getTime() + DAY) add({ id: 'image_future', severity: 'strong', method: 'image_metadata', text: `The image says it was saved on ${fmtDate(d)}, which is in the future.`, evidence: m.dateTime });
    }
    if (!metadataSeen) add({ id: 'no_exif', severity: 'info', method: 'image_metadata', text: 'The image has no camera or editing information. That is normal for screenshots and for images sent through WhatsApp, which removes it.' });
    else if (!tools.length && (m.make || m.software)) add({ id: 'image_source', severity: 'info', method: 'image_metadata', text: `The image metadata mentions ${[m.make, m.model, m.software].filter(Boolean).join(' ')}. No editing tool was named.` });
  }

  // 4. Content checks on extracted text
  let kind: DocKind = input.claimedKind ?? (text ? classifyKind(text, fileName) : classifyKind('', fileName));
  const hasText = text.replace(/\s/g, '').length > 20;
  if (sniffed === 'pdf' && readable && !hasText) add({ id: 'no_text', severity: 'info', method: 'text_consistency', text: 'This PDF has no readable text. It is probably a scan or a photo saved as PDF, so we could only check the file itself, not what it says.' });
  if (isImage) add({ id: 'image_text', severity: 'info', method: 'text_consistency', text: 'Reading the words inside images needs the AI engine, which is not switched on in this version. We checked the file itself only.' });

  if (hasText) {
    const dates = findDates(text);
    const docDates = dates.filter((d) => !isForwardLabel(d.context));
    const banks = findBanks(text, pack);
    if (banks.length) add({ id: 'bank_named', severity: 'info', method: 'text_consistency', text: `The document names ${banks.join(', ')}. Anyone can type a bank's name, so this does not confirm the bank issued it.` });

    // Invoice presented as proof of payment: strong warning.
    if (input.claimedKind === 'proof_of_payment' && classifyKind(text, fileName) === 'invoice') {
      const hasPaymentConfirmation = /amount paid|transfer(?:red)? successful|payment (?:successful|confirmed|received)|paid in full|receipt of payment/i.test(text);
      if (!hasPaymentConfirmation) {
        add({ id: 'invoice_not_payment', severity: 'strong', method: 'text_consistency', text: 'This looks like an invoice, not a proof of payment. An invoice shows what someone owes. It does not confirm that money was paid. Ask for a proof of payment downloaded from their banking app instead.' });
        kind = 'invoice';
      }
    }

    if (kind === 'proof_of_payment') {
      const future = docDates.filter((d) => d.date.getTime() > now.getTime() + DAY);
      if (future.length) add({ id: 'future_date', severity: 'strong', method: 'text_consistency', text: `The payment date on the document (${future[0].raw}) is in the future. A future-dated or scheduled payment has not been paid yet and can be cancelled.`, evidence: future.map((d) => d.raw).join(', ') });
      const pend = text.match(PENDING_RE);
      if (pend) add({ id: 'pending_words', severity: 'medium', method: 'text_consistency', text: `The document uses the word "${pend[0]}". That means the money may not have arrived yet.`, evidence: pend[0] });
      const labelled = [...new Set(findLabelledAmounts(text, pack))];
      if (labelled.length > 1) add({ id: 'amount_mismatch', severity: 'medium', method: 'text_consistency', text: `The document shows different payment amounts: ${labelled.map(money).join(' and ')}. A genuine confirmation shows one amount.`, evidence: labelled.map(money).join(' vs ') });
      if (input.expectedAmount) {
        const want = normaliseAmount(input.expectedAmount);
        const all = findAmounts(text, pack);
        if (want !== null && all.length && !all.includes(want)) add({ id: 'expected_amount', severity: 'medium', method: 'user_comparison', text: `You said the payment should be ${money(want)}, but that amount does not appear on the document.`, evidence: `found: ${[...new Set(all)].map(money).join(', ')}` });
        else if (want !== null && all.includes(want)) verified.push(`The amount you entered (${money(want)}) appears on the document. That only confirms what is written, not that the money was paid.`);
      }
      if (!hasReference(text)) add({ id: 'no_reference', severity: 'info', method: 'text_consistency', text: 'We could not find a payment reference number. Genuine confirmations usually include one.' });
    }

    if (kind === 'proof_of_residence') {
      const past = docDates.filter((d) => d.date.getTime() <= now.getTime() + DAY).sort((a, b) => b.date.getTime() - a.date.getTime());
      if (past.length) {
        const age = Math.floor((now.getTime() - past[0].date.getTime()) / DAY);
        if (age > pack.residenceMaxAgeDays) add({ id: 'stale_residence', severity: 'medium', method: 'text_consistency', text: `The most recent date on this document is ${past[0].raw}, about ${Math.round(age / 30)} months ago. Most institutions only accept proof of address from the last three months.`, evidence: past[0].raw });
      } else add({ id: 'no_date', severity: 'info', method: 'text_consistency', text: 'We could not find a date on this document, so we could not check how recent it is.' });
    }

    if (input.expectedName) {
      const tokens = input.expectedName.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
      const lower = text.toLowerCase();
      const hits = tokens.filter((t) => lower.includes(t));
      if (tokens.length && !hits.length) add({ id: 'expected_name', severity: 'medium', method: 'user_comparison', text: `The name you entered (${input.expectedName}) does not appear on the document.` });
      else if (hits.length) verified.push(`The name you entered appears on the document. That only confirms what is written, not who the person is.`);
    }
  }

  // 5. State (constitution 8.2)
  const strong = f.filter((x) => x.severity === 'strong').length;
  const medium = f.filter((x) => x.severity === 'medium').length;
  let state: AssessmentState;
  if (strong || medium >= 2) state = 'stop';
  else if (medium === 1) state = 'pause';
  else if (!readable || pdfFailed || sniffed === 'unknown' || isImage || !hasText) state = 'insufficient';
  else state = 'none_found';

  if (kind === 'unknown' && input.claimedKind) kind = input.claimedKind;
  const unknown: string[] = [];
  if (kind === 'proof_of_payment' || kind === 'bank_statement') unknown.push('Whether the money has actually arrived. No document, screenshot or SMS can confirm that. Only your own banking app can.');
  if (kind === 'proof_of_residence') unknown.push('Whether this person actually lives at this address. A real address on a real bill does not prove that.');
  if (kind === 'invoice') unknown.push('Whether this invoice has been paid. An invoice shows what is owed, not what has been paid.');
  unknown.push('Whether the named bank, municipality or company really issued this document.');
  unknown.push('Who created or sent this file.');
  unknown.push('A forgery made from scratch can pass every check here. A clean result is not a guarantee.');

  const nextSteps: string[] = [];
  if (kind === 'proof_of_payment' || kind === 'bank_statement' || kind === 'unknown') nextSteps.push(pack.confirmPaymentStep);
  if (kind === 'proof_of_payment') nextSteps.push('Do not hand over goods, keys or services until the money shows as available, even if the person is in a hurry.');
  if (kind === 'proof_of_residence') nextSteps.push('Ask for a second, different document for the same address, or contact the issuer using a number you found yourself.');
  if (kind === 'payslip') nextSteps.push("Call the employer on a number you found yourself, not the one on the payslip, and confirm the person's employment.");
  if (kind === 'invoice') nextSteps.push('Ask for a proof of payment from their bank, not an invoice. A banking app proof of payment shows the deduction from their account.');
  if (state === 'stop') nextSteps.push(pack.reportStep);
  if (state === 'insufficient') nextSteps.push('Ask the sender for the original PDF downloaded from their banking app or the issuer, not a screenshot or a forwarded copy.');

  return {
    state, stateLabel: STATE_LABEL[state], engineLabel: ENGINE_LABEL, kind, kindLabel: DOC_KIND_LABEL[kind], fileName,
    fileType: TYPE_LABEL[sniffed], sizeBytes: bytes.length, sha256: hash, pages: pdf?.pages,
    noticed: f.sort((a, b) => rank(a) - rank(b)), verified, unknown, nextSteps,
    limitations: 'This check looks at the file itself and the words in it. It does not contact any bank or issuer, cannot read text inside photos yet, and has only been tested on sample documents we created, not on real fraud cases.',
    checkedAt: now.toISOString(),
  };
}

const rank = (x: Finding) => ({ strong: 0, medium: 1, info: 2 })[x.severity];
