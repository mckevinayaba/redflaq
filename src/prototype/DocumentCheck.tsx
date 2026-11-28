import { useRef, useState } from 'react';
import { Control, Icon } from './controls';
import { downloadEvidence } from './Evidence';
import { inspectDocument } from './forensics/inspect';
import { browserPdfReader } from './forensics/pdfReader';
import { UNIVERSAL } from './forensics/countryPacks';
import { METHOD_LABEL, type DocKind, type DocumentReport } from './forensics/types';

type FeedbackChoice = 'right' | 'genuine' | 'fake';
interface StoredFeedback { timestamp: string; state: string; kind: string; sha256prefix: string; feedback: FeedbackChoice; }
const FB_KEY = 'rf2-doc-feedback';
function loadFeedback(): StoredFeedback[] { try { return JSON.parse(localStorage.getItem(FB_KEY) ?? '[]'); } catch { return []; } }
function saveFeedback(item: StoredFeedback) { try { const all = loadFeedback(); all.push(item); localStorage.setItem(FB_KEY, JSON.stringify(all.slice(-100))); } catch { /* storage unavailable */ } }
function clearFeedback() { try { localStorage.removeItem(FB_KEY); } catch { /* storage unavailable */ } }

// [id, chip label, DocKind to pass to engine, intent description for evidence card]
const KINDS: [string, string, DocKind | undefined, string][] = [
  ['auto',    'I am not sure',           undefined,            'Document check'],
  ['pop',     'Someone paid me', 'proof_of_payment', 'Presented as proof of payment'],
  ['por',     'Where someone lives','proof_of_residence','Presented as proof of address'],
  ['payslip', 'What someone earns',  'payslip',            'Presented as proof of income'],
  ['inv',     'A bill or invoice',    'invoice',            'Checked as an invoice or bill'],
];
const SAMPLES: [string, string][] = [
  ['pop_genuine_fnb.pdf', 'A normal payment slip'],
  ['pop_edited_ilovepdf.pdf', 'A payment slip someone changed'],
  ['pop_future_dated.pdf', 'A payment dated in the future'],
  ['pop_canva.pdf', 'A slip made in a design app'],
  ['por_stale.pdf', 'An old proof of address'],
  ['pop_renamed_image.pdf', 'A photo pretending to be a PDF'],
];
// Samples are checked as of the day they were made, so date rules give the same result every time.
const SAMPLE_DAY = new Date('2026-11-28T10:00:00+02:00');
const CLS: Record<DocumentReport['state'], string> = { stop: 'stop', pause: 'pause', none_found: 'go', insufficient: 'care' };
const SUMMARY: Record<DocumentReport['state'], string> = {
  stop: 'We found strong warning signs in this file. Do not hand over anything until you have confirmed it independently.',
  pause: 'We found something worth checking before you rely on this document.',
  none_found: 'We did not find known warning signs in this file. That is not proof it is genuine.',
  insufficient: 'We could not read enough of this file to give you a useful result.',
};
const STEPS = ['Checking what kind of file it is', 'Looking for signs it was changed', 'Reading the words and numbers', 'Writing what you should do'];
const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export default function DocumentCheck({ onBack, onRecover, notify }: { onBack: () => void; onRecover: () => void; notify: (m: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState('auto'), [amount, setAmount] = useState(''), [name, setName] = useState('');
  const [busy, setBusy] = useState(false), [progress, setProgress] = useState(0), [report, setReport] = useState<DocumentReport | null>(null), [checked, setChecked] = useState<number[]>([]);
  const [feedbackGiven, setFeedbackGiven] = useState<FeedbackChoice | null>(null);
  const [intentLabel, setIntentLabel] = useState('Document check');

  function giveFeedback(r: DocumentReport, choice: FeedbackChoice) {
    saveFeedback({ timestamp: new Date().toISOString(), state: r.state, kind: r.kind, sha256prefix: r.sha256.slice(0, 16), feedback: choice });
    setFeedbackGiven(choice);
  }

  async function check(bytes: Uint8Array, fileName: string, now?: Date) {
    if (bytes.length > 20 * 1024 * 1024) { notify('Choose a file smaller than 20 MB.'); return; }
    setBusy(true); setReport(null); setChecked([]); setProgress(0);
    setFeedbackGiven(null);
    const selectedKind = KINDS.find((k) => k[0] === kind);
    setIntentLabel(selectedKind?.[3] ?? 'Document check');
    const work = inspectDocument({ bytes, fileName, claimedKind: selectedKind?.[2], expectedAmount: amount.trim() || undefined, expectedName: name.trim() || undefined, now }, browserPdfReader, UNIVERSAL);
    for (let i = 1; i <= 4; i++) { await new Promise((r) => setTimeout(r, 350)); setProgress(i); }
    try { setReport(await work); } catch { notify('We could not open this file. Try the original PDF.'); }
    setBusy(false); window.scrollTo(0, 0);
  }
  async function onFile(file: File) { check(new Uint8Array(await file.arrayBuffer()), file.name); }
  async function sample(file: string) {
    try { const res = await fetch(`${import.meta.env.BASE_URL}samples/documents/${file}`); if (!res.ok) throw new Error(); check(new Uint8Array(await res.arrayBuffer()), file, SAMPLE_DAY); } catch { notify('Sample unavailable offline.'); }
  }
  function download(r: DocumentReport) {
    downloadEvidence([
      'REDFLAQ DOCUMENT EVIDENCE CARD', r.checkedAt, `${r.stateLabel} · ${r.kindLabel}`, r.engineLabel, '',
      `File: ${r.fileName} (${r.fileType}, ${size(r.sizeBytes)})`, `SHA-256: ${r.sha256}`, '',
      'What we noticed', ...r.noticed.map((n) => `- ${n.text}${n.evidence ? ` [${METHOD_LABEL[n.method]}: ${n.evidence}]` : ''}`), '',
      'What was verified', ...r.verified.map((v) => `- ${v}`), '', 'Still unknown', ...r.unknown.map((u) => `- ${u}`), '',
      'Do this next', ...r.nextSteps.map((s) => `- ${s}`), '', r.limitations, 'This is not a judgement of any person. Do not confront anyone based on this check.',
    ].join('\n'));
  }

  if (busy) return <section className="page analyzing"><div className="pulse"><Icon name="file-search"/></div><h1 className="h2">Checking your document</h1><p className="muted small">This takes a few seconds.</p><ul className="steps">{STEPS.map((s, i) => <li key={s} className={progress > i ? 'done' : ''}><Icon name="circle-check"/>{s}</li>)}</ul><p className="muted small doc-private"><Icon name="lock"/>The file is checked on this phone. It is not sent anywhere.</p></section>;

  if (report) {
    const r = report;
    return <section className="page"><article className="paper" aria-labelledby="dh">
      <div className={`verdict ${CLS[r.state]}`}><p className="eyebrow">Your result · {intentLabel !== 'Document check' ? intentLabel : r.kindLabel}</p><h2 id="dh">{r.stateLabel}</h2><p>{SUMMARY[r.state]}</p><div className="ctx"><span>{r.engineLabel.split('.')[0]}</span><span>File stayed on this device</span><span>Checked {new Date(r.checkedAt).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}</span></div></div>
      <div className="ev"><h4><Icon name="eye"/>What we saw</h4><ul>{r.noticed.length ? r.noticed.map((n) => <li key={n.id}><span className={`k ${n.severity === 'strong' ? 'red' : n.severity === 'medium' ? 'amber' : 'grey'}`}/><span>{n.text}<span className="prov">{METHOD_LABEL[n.method]}{n.evidence ? ` · ${n.evidence}` : ''}</span></span></li>) : <li><span className="k grey"/><span>We did not find known warning signs in this file.</span></li>}</ul></div>
      <div className="ev"><h4><Icon name="badge-check"/>What is proven</h4><ul>{r.verified.map((v) => <li key={v}><span className="k green"/><span>{v}</span></li>)}<li><span className="k grey"/><span>Nothing about the payment, the bank or the person is proven.<span className="prov">A document only shows what is written on it. Only your bank app, or the company that made it, can prove it.</span></span></li></ul></div>
      <div className="ev"><h4><Icon name="circle-help"/>What we still do not know</h4><ul>{r.unknown.map((u) => <li key={u}><span className="k grey"/><span>{u}</span></li>)}</ul></div>
      <div className="ev todo"><h4><Icon name="list-checks"/>What to do now</h4><ul>{r.nextSteps.map((t, i) => <li key={t} className={checked.includes(i) ? 'checked' : ''}><input type="checkbox" checked={checked.includes(i)} onChange={(e) => setChecked((p) => (e.target.checked ? [...p, i] : p.filter((n) => n !== i)))} aria-label={`Mark step ${i + 1} done`}/><span>{t}</span></li>)}</ul></div>
      <div className="ev doc-file"><h4><Icon name="file-text"/>The file we checked</h4><dl><dt>Name</dt><dd>{r.fileName}</dd><dt>Type</dt><dd>{r.fileType}{r.pages ? ` · ${r.pages} page${r.pages > 1 ? 's' : ''}` : ''} · {size(r.sizeBytes)}</dd><dt>File code</dt><dd className="mono">{r.sha256.slice(0, 16)}…{r.sha256.slice(-8)}</dd></dl></div>
      <div className="paper-actions"><Control className="btn primary" onClick={() => download(r)}><Icon name="download"/>Download this result</Control><Control className="btn ghost" onClick={() => setReport(null)}><Icon name="file-search"/>Check another document</Control>{r.kind === 'proof_of_payment' && <Control className="btn ghost" onClick={onRecover}><Icon name="life-buoy"/>I already handed over. Help me now</Control>}</div>
      <p className="disclaimer">{r.limitations} Never treat a document as proof that money was paid. This is guidance, not a judgement of any person.</p>
    </article>
    <div className="feedback">
      {feedbackGiven ? <span>Thank you. Your answer is saved on this phone only. It is never sent anywhere.</span> : <>
        <span>Later, when you know the truth, tell us: was this right?</span>
        <Control onClick={() => giveFeedback(r, 'right')}>Yes</Control>
        <Control onClick={() => giveFeedback(r, 'genuine')}>No, it was genuine</Control>
        <Control onClick={() => giveFeedback(r, 'fake')}>No, it was fake</Control>
      </>}
      <Control onClick={onBack}>Back</Control>
      <Control className="link-btn" style={{fontSize:'12px',color:'var(--muted-2)'}} onClick={() => { clearFeedback(); notify('Your answers were deleted from this phone.'); }}>Delete my answers</Control>
    </div></section>;
  }

  return <section className="page"><div className="hero"><p className="eyebrow">Check a payment slip or document</p><h1 className="h-display hero-title sub-title">Is this document real?</h1><p className="lede">Someone sent you a payment slip, a proof of address or a payslip? Check it before you hand anything over.</p>
    <div className="composer doc-composer">
      <p className="eyebrow">What is this document supposed to show?</p>
      <div className="chips doc-kinds" role="radiogroup" aria-label="Document type">{KINDS.map(([id, label]) => <Control key={id} role="radio" aria-checked={kind === id} className={`chip ${kind === id ? 'on' : ''}`} onClick={() => setKind(id)}>{label}</Control>)}</div>
      <div className="doc-fields"><div className="field"><label htmlFor="doc-amount">{kind === 'inv' ? 'How much is on the invoice? (optional)' : 'How much did they say they paid? (optional)'}</label><input id="doc-amount" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="For example 6500"/></div><div className="field"><label htmlFor="doc-name">Whose name should be on it? (optional)</label><input id="doc-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="For example Thabo Mokoena"/></div></div>
      <input ref={input} type="file" hidden accept="application/pdf,image/png,image/jpeg,image/webp,image/heic,.pdf,.heic" aria-label="Choose a document" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ''; }}/>
      <Control className="btn coral full doc-pick" onClick={() => input.current?.click()}><Icon name="file-search"/>Choose the document</Control>
    </div>
    <p className="privacy-line"><Icon name="lock"/>Your file is checked on this phone. It is never sent or kept.</p>
  </div>
  <div className="section"><div className="section-head"><h2 className="h2">Or try an example</h2></div><p className="muted small">These are practice documents we made. They are not real bank documents. We check them as if today were 28 November 2026, the day we made them.</p><div className="samples doc-samples">{SAMPLES.map(([file, label]) => <Control key={file} className="sample" onClick={() => sample(file)}>{label}</Control>)}</div></div>
  <div className="section"><div className="section-head"><h2 className="h2">What this checks</h2></div><div className="tile-list">{[['Is the file what it says it is?', 'A photo renamed to look like a PDF is caught straight away.'], ['Was it changed after it was made?', 'Changes leave marks inside the file, even if you cannot see them.'], ['Which app made it?', 'Banks do not make payment slips in Canva or Photoshop.'], ['Do the dates, amounts and words add up?', 'A date in the future, the word "scheduled", or two different amounts.']].map(([t, s]) => <div className="row" key={t}><span><b>{t}</b><span>{s}</span></span><Icon name="circle-check"/></div>)}</div><p className="muted small doc-limit">It cannot prove that money was paid, or that someone lives at an address. Only your own bank app, or the company that made the document, can.</p></div>
  </section>;
}
