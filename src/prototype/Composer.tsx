import { useRef } from 'react';
import { Control, Icon } from './controls';
import { DOORS, INTENTS, SAMPLES } from './data';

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

/** The three main things RedFlaq checks, as big, obvious buttons. */
export function CheckDoors({onSelect}:{onSelect:(id:string)=>void}) {
  return <div className="doors">{DOORS.map((d,i)=><Control key={d.id} className={`door ${i===0?'door-main':''}`} onClick={()=>onSelect(d.id)}><span className="door-top"><span className="ic"><Icon name={d.icon}/></span><span className={`door-price ${d.price==='Free'?'free':''}`}>{d.price}</span></span><b>{d.b}</b><span>{d.s}</span><span className="door-go">{i===0?'Start':'Open'}<Icon name="arrow-right"/></span></Control>)}</div>;
}

export function IntentGrid({onSelect}:{onSelect:(intent:string)=>void}) {
  return <div className="intents">{INTENTS.map(i=><Control key={i.id} className="intent" onClick={()=>onSelect(i.id)}><span className={`ic ${i.cls}`}><Icon name={i.icon}/></span><span><b>{i.b}</b><span>{i.s}</span></span></Control>)}</div>;
}
