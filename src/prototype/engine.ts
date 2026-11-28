/** Each rule has: what we saw (obs), why it matters in plain words (clue) and what to do (act). */
export const RULES = [
  {id:'pop', w:3, re:/(proof of payment|\bpop\b|made the payment|payment (has been )?sent|take \d+ ?(hours|hrs) to reflect|check your (bank|email))/i,
    obs:'They say they already paid you.', clue:'Fake payment slips are easy to make on a phone. "It will show in 24 hours" is what people say when there is no money.', act:'Open your own bank app. If the money is not there, do not hand anything over.'},
  {id:'upfront', w:3, re:/(deposit|pay (first|upfront|before)|holding fee|admin fee|application fee|training (and uniform )?fee|uniform fee|registration fee)/i,
    obs:'They want money before you get anything.', clue:'Once you pay first, nothing protects you any more. This is the most common trick.', act:'Do not pay a deposit or a fee until you have seen the item, the place or a signed job offer in person.'},
  {id:'urgent', w:2, re:/(urgent|today|asap|right now|many (people|buyers) (are )?interested|first come|last chance|relocating tomorrow|by today|kindly pay)/i,
    obs:'They are rushing you.', clue:'Scammers rush you so you do not have time to think or to ask someone.', act:'Slow down. If the deal is real, it will still be there tomorrow.'},
  {id:'offplatform', w:2, re:/(whatsapp me|my other number|move to whatsapp|telegram|text me on)/i,
    obs:'They want to move to another app or number.', clue:'On the site where you found the advert there is a record and a way to report them. On a private chat there is not.', act:'Keep talking on the site where you found the advert.'},
  {id:'irreversible', w:2, re:/(payshap|e-?wallet|cash ?send|instant money|voucher|crypto|usdt|bitcoin)/i,
    obs:'They want a payment you cannot get back.', clue:'PayShap, eWallet, cash-send, vouchers and crypto arrive at once. After you send, the bank usually cannot get the money back.', act:'Only pay this way after the item is in your hands, or after you have checked the person.'},
  {id:'courier', w:2, re:/(courier|paxi|delivery fee|my driver|send a driver)/i,
    obs:'They do not want to meet face to face.', clue:'With a "driver" or a "courier" you never see who you are really dealing with.', act:'Meet in person in a busy public place, or use a site that protects buyers.'},
  {id:'remote', w:2, re:/(overseas|out of (the )?country|abroad|can'?t do a viewing|no viewing|deployed)/i,
    obs:'They say they are far away and cannot meet.', clue:'"I am overseas" is the most common story in rental and romance scams.', act:'Go and see the place, or ask for a live video call with the agent there. Check the agent with the PPRA, the board that registers property agents.'},
  {id:'bankchange', w:3, re:/(bank(ing)? details (have )?changed|new account number|changed (our )?bank|update (the|our) account)/i,
    obs:'They say their bank details changed.', clue:'Criminals break into email accounts and send "new bank details" so your money goes to them.', act:'Phone the supplier on the number you already had, not a number in this message, before you pay.'},
  {id:'otp', w:4, re:/(\botp\b|one[- ]time pin|verification code)/i,
    obs:'They want a PIN or code that was sent to you.', clue:'That code (an OTP) is the key to your bank account or WhatsApp. Whoever has it can get in.', act:'Never share an OTP with anyone. No bank, courier or shop will ever ask you for it.'},
  {id:'link', w:1, re:/(https?:\/\/|bit\.ly|tinyurl|wa\.me)/i,
    obs:'There is a link in the message.', clue:'Links can open fake bank or delivery pages that steal your details. RedFlaq did not open it.', act:'Do not tap the link. Open the official app, or type the website yourself.'},
  {id:'overpay', w:3, re:/(overpaid|sent too much|refund the difference|pay (back )?the difference)/i,
    obs:'They say they paid too much and want some back.', clue:'Usually there was never any money. If you send back the "extra", you lose your own money.', act:'Send nothing back until the full amount is in your own bank account and has cleared.'}
];

const VERIFY = "Check the person's public records with RedFlaq, and confirm what they told you without using their number or their link";
export const CATS = {
  pay:{name:'Buying from a stranger', unknown:['If the seller really owns the item','If the item exists and works','If the bank account belongs to the seller'], verify:VERIFY},
  receive:{name:'Someone says they paid you', unknown:['If the money is really in your account','If the payment slip is real','Who is coming to collect'], verify:VERIFY},
  rent:{name:'Renting a place', unknown:['If this person owns or manages the place','If the agent is registered','If the advert was copied from somewhere else'], verify:VERIFY},
  hire:{name:'Hiring someone', unknown:['If the person is who they say they are','If their references are real','If they can really do the work'], verify:VERIFY},
  meet:{name:'Meeting a stranger', unknown:['If the person is who they say they are','If the meeting place is safe'], verify:VERIFY},
  job:{name:'A job offer', unknown:['If the company is real','If the person works for that company','If the job exists'], verify:VERIFY},
  business:{name:'A business payment', unknown:['If the supplier really changed banks','If the message really came from the supplier'], verify:VERIFY},
  general:{name:'A message', unknown:['Who really sent this','If what they say is true'], verify:VERIFY}
};

export function guessIntent(t: string){
  if(/proof of payment|made the payment|reflect|my driver/i.test(t)) return 'receive';
  if(/flat|rent|landlord|viewing|apartment|room/i.test(t)) return 'rent';
  if(/job|shortlisted|recruit|interview|salary/i.test(t)) return 'job';
  if(/bank details|invoice|supplier/i.test(t)) return 'business';
  if(/plumber|nanny|electrician|helper|cleaner/i.test(t)) return 'hire';
  if(/meet|date|pick you up/i.test(t)) return 'meet';
  if(/available|selling|price|r\s?\d/i.test(t)) return 'pay';
  return 'general';
}

export function analyse(text: string, intent?: string){
  const hits = RULES.map(r => ({r, m:text.match(r.re)})).filter(x => x.m);
  const score = hits.reduce((a,x)=>a+x.r.w,0);
  const cat = CATS[intent] ? intent : guessIntent(text);
  let verdict;
  if(score>=8) verdict={cls:'stop', label:'Stop and verify', plain:'Do not pay or hand over anything yet.', why:'We found several tricks that scammers use, all in one message.'};
  else if(score>=3) verdict={cls:'pause', label:'Pause and check', plain:'Check this before you pay or hand anything over.', why:'We found something that scammers often use.'};
  else verdict={cls:'go', label:'No known warning patterns identified', plain:'We did not find a known trick. That does not mean it is safe.', why:'Still do the checks below before you pay or meet.'};
  return {text, cat, catName:CATS[cat].name, hits, score, verdict, at:new Date()};
}


export type LocalResult = ReturnType<typeof analyse>;
export function minutesRemaining(end: number, now: number) { return Math.max(0, Math.round((end-now)/1000)); }
export function extendTimer(end: number) { return end + 15 * 60000; }
