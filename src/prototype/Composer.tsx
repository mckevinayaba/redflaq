import { useRef } from 'react';
import { Control, Icon } from './controls';
import { DOORS, INTENTS, SAMPLES } from './data';
import { PersonCheckIcon, MessageScanIcon, DocumentScanIcon } from './icons/RedFlaqIcons';

export default function Composer({text,intent,onText,onRun,onImage,onVoice,onDocument,recording}:{text:string;intent:string|null;onText:(v:string)=>void;onRun:(text:string,intent?:string)=>void;onImage:(file:File)=>void;onVoice:()=>void;onDocument:()=>void;recording:boolean}) {
  const input=useRef<HTMLInputElement>(null);
  const selected=INTENTS.find(i=>i.id===intent);
  return <>
    <form className="composer" id="composer" onSubmit={e=>{e.preventDefault();onRun(text,intent || undefined);}}>
      {selected && <p className="eyebrow">You said: {selected.b}</p>}
      <label className="sr-only" htmlFor="msg">Paste the message here</label>
      <textarea id="msg" value={text} onChange={e=>onText(e.target.value)} placeholder="Paste the message here, or tell us what is happening. For example: The seller wants R1,000 by PayShap before I see the phone." />
      <input ref={input} type="file" hidden accept="image/png,image/jpeg,image/webp" aria-label="Choose a screenshot" onChange={e=>{const file=e.target.files?.[0];if(file)onImage(file);e.target.value='';}} />
      <div className="composer-row">
        <Control type="button" className="tool" onClick={()=>input.current?.click()}><Icon name="image"/>Screenshot</Control>
        <Control type="button" className="tool" onClick={onDocument}><Icon name="file-search"/>Payment slip</Control>
        <Control type="button" className="tool" onClick={onVoice}><Icon name="mic"/>{recording?'Stop':'Speak'}</Control>
        <Control type="submit" className="go"><Icon name="scan-search"/>Check it</Control>
      </div>
    </form>
    <p className="samples-label">Not sure what to paste? Tap an example:</p>
    <div className="samples">{SAMPLES.map(s=><Control key={s.label} className="sample" onClick={()=>onRun(s.text,s.intent)}>{s.label}</Control>)}</div>
    <p className="privacy-line"><Icon name="lock"/>Free. No account needed. What you type stays on this phone.</p>
  </>;
}

const DOOR_ICONS = {
  person: <PersonCheckIcon size={36}/>,
  message: <MessageScanIcon size={22}/>,
  document: <DocumentScanIcon size={22}/>,
};

/**
 * Three entry points — person check is visually primary (it is where RedFlaq started),
 * message and document share a secondary row. No identical icon containers.
 */
export function CheckDoors({ onSelect }: { onSelect: (id: string) => void }) {
  const [primary, ...secondary] = DOORS;
  return (
    <div className="doors-layout">
      <Control className="door-hero" onClick={() => onSelect(primary.id)}>
        <span className="door-hero-icon" aria-hidden="true">{DOOR_ICONS[primary.id as keyof typeof DOOR_ICONS]}</span>
        <span className="door-hero-body">
          <span className="eyebrow">Where RedFlaq started</span>
          <b>{primary.b}</b>
          <span>{primary.s}</span>
          <span className="door-hero-foot">
            <span className="door-badge">{primary.price}</span>
            <span className="door-cta-label">Start a check<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
          </span>
        </span>
      </Control>
      <div className="door-pair">
        {secondary.map(d => (
          <Control key={d.id} className="door-mini" onClick={() => onSelect(d.id)}>
            <span className="door-mini-icon" aria-hidden="true">{DOOR_ICONS[d.id as keyof typeof DOOR_ICONS]}</span>
            <b>{d.b}</b>
            <span>{d.s}</span>
            <span className="door-free">Free</span>
          </Control>
        ))}
      </div>
    </div>
  );
}

export function IntentGrid({onSelect}:{onSelect:(intent:string)=>void}) {
  return <div className="intents">{INTENTS.map(i=><Control key={i.id} className="intent" onClick={()=>onSelect(i.id)}><span className={`ic ${i.cls}`}><Icon name={i.icon}/></span><span><b>{i.b}</b><span>{i.s}</span></span></Control>)}</div>;
}
