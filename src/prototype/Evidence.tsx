import { useState } from 'react';
import { Control, Icon } from './controls';
import { CATS, type LocalResult } from './engine';
import type { EvidenceCard } from '@/hooks/useAnalyseTrust';

export function downloadEvidence(text:string) {
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a');a.href=url;a.download='redflaq-evidence.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const AI_LABEL='AI analysis. It can be wrong. Check for yourself.';
const LOCAL_LABEL='Pattern check on this phone. Not an AI analysis.';
const STATE_OF:Record<string,string>={STOP:'Stop and verify',PAUSE:'Pause and check'};

export default function Evidence({result,ai,onVerify,onSafe,onRecover,onSave,onAgain,onFeedback}:{result:LocalResult;ai?:EvidenceCard|null;onVerify:()=>void;onSafe:()=>void;onRecover:()=>void;onSave:()=>void;onAgain:()=>void;onFeedback:(v:boolean)=>void}) {
  const [checked,setChecked]=useState<number[]>([]);
  const cat=CATS[result.cat];
  const cls=ai ? ai.verdict==='STOP'?'stop':ai.verdict==='PAUSE'?'pause':'care' : result.verdict.cls;
  const state=ai ? STATE_OF[ai.verdict] || 'No known warning patterns identified' : result.verdict.label;
  const plain=ai?.headline || result.verdict.plain;
  const why=ai?.context_note || result.verdict.why;
  const observations=ai?ai.signals.map(s=>({obs:s.observation,clue:'',match:s.category})):result.hits.map(h=>({obs:h.r.obs,clue:h.r.clue,match:h.m[0]}));
  const actions=ai?.next_steps.map(s=>s.action) || Array.from(new Set([...result.hits.map(h=>h.r.act),cat.verify+'.']));
  if(actions.length===1)actions.push('Confirm who they are in a way you already trust before you pay or meet.');
  const unknown=ai?.questions_to_ask || cat.unknown;
  return <section className="page"><article className="paper" aria-labelledby="vh">
    <div className={`verdict ${cls}`}><p className="eyebrow">Your result · {result.catName}</p><h2 id="vh">{state}</h2><p className="verdict-plain">{plain}</p><p>{why}</p><div className="ctx"><span>{observations.length} warning sign{observations.length===1?'':'s'}</span><span>{ai?AI_LABEL:LOCAL_LABEL}</span><span>This is not a judgement of any person</span></div></div>
    <div className="ev"><h4><Icon name="eye"/>What we saw</h4><p className="message-quote">{result.text}</p><ul>{observations.length ? observations.map((h,i)=><li key={i}><span className="k red"/><span><b className="obs">{h.obs}</b>{h.clue&&<span className="clue"><Icon name="lightbulb"/><span><b>Why this matters:</b> {h.clue}</span></span>}<span className="prov">{ai?'Found by AI':'Found the words'} “{h.match}”</span></span></li>):<li><span className="k grey"/><span>We did not find a known trick in these words. Scammers change their words, so still do the steps below.</span></li>}</ul></div>
    <div className="ev"><h4><Icon name="badge-check"/>What is proven</h4><ul><li><span className="k grey"/><span>Nothing in this message is proven yet.<span className="prov">RedFlaq only says something is proven when a trusted source confirms it, with the date and time.</span></span></li></ul></div>
    <div className="ev"><h4><Icon name="circle-help"/>What we still do not know</h4><ul>{unknown.map(u=><li key={u}><span className="k grey"/><span>{u}</span></li>)}</ul></div>
    <div className="ev todo"><h4><Icon name="list-checks"/>What to do now</h4><p className="muted small">Tick each step when you have done it.</p><ul>{actions.map((t,i)=><li key={i} className={checked.includes(i)?'checked':''}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(prev=>e.target.checked?[...prev,i]:prev.filter(n=>n!==i))} aria-label={`Mark step ${i+1} done`}/><span>{t}</span></li>)}</ul></div>
    <div className="paper-actions"><Control className="btn wa" onClick={onVerify}><Icon name="user-search"/>Check this person's public records</Control><Control className="btn primary" onClick={onSafe}><Icon name="map-pin"/>Plan a safe meeting</Control><Control className="btn ghost" onClick={onRecover}><Icon name="life-buoy"/>I already paid. Help me now</Control><Control className="btn ghost" onClick={onSave}><Icon name="bookmark"/>Save this deal</Control><Control className="btn ghost" onClick={()=>downloadEvidence(`REDFLAQ RESULT\n${result.at.toISOString()}\n${state}: ${plain}\n${ai?AI_LABEL:LOCAL_LABEL}\n\nThe message\n${result.text}\n\nWhat we saw\n${observations.map(o=>`- ${o.obs}${o.clue?` Why this matters: ${o.clue}`:''}`).join('\n')}\n\nWhat is proven\nNothing is proven yet.\n\nWhat we still do not know\n${unknown.map(u=>`- ${u}`).join('\n')}\n\nWhat to do now\n${actions.map(a=>`- ${a}`).join('\n')}\n\nThis is guidance, not a judgement of any person. Do not confront anyone because of this check.`)}><Icon name="download"/>Download this result</Control></div>
    <p className="disclaimer">{ai?.limitations ? `${ai.limitations} ` : ''}This is a warning guide, not proof and not a judgement of any person. Always check payments in your own bank app. Do not confront anyone because of this result. If you are in danger now, call the police.</p>
  </article><div className="feedback"><span>Did this help?</span><Control onClick={()=>onFeedback(true)}>Yes</Control><Control onClick={()=>onFeedback(false)}>Not really</Control><Control onClick={onAgain}>Check something else</Control></div></section>;
}
