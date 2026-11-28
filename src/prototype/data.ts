import marketplace from '@/assets/prototype/signal-marketplace.jpg.asset.json';
import rental from '@/assets/prototype/signal-rental.jpg.asset.json';
import payment from '@/assets/prototype/signal-payment.jpg.asset.json';
import meet from '@/assets/prototype/signal-meet.jpg.asset.json';
// Local Vite has no asset gateway; published and hosted preview URLs do.
const assetUrl = (url:string) => typeof window !== 'undefined' && ['localhost','127.0.0.1'].includes(window.location.hostname) ? new URL(url,'https://redflaq.com').href : url;
export const IMG = { marketplace:assetUrl(marketplace.url), rental:assetUrl(rental.url), payment:assetUrl(payment.url), meet:assetUrl(meet.url) };
export const SAMPLES = [
  {label:'A seller wants a deposit first', intent:'pay', text:"Hi, the Canon 250D is still available. R4,800 because I'm relocating tomorrow. Many people are interested so pay a R1,000 deposit via PayShap today and I'll send it with my courier. WhatsApp me on my other number."},
  {label:'A buyer says they paid me', intent:'receive', text:"I've made the payment of R6,500, here is the proof of payment. Please check, it can take 24 hours to reflect. My driver is coming to collect now, it's urgent."},
  {label:'A room I cannot go and see', intent:'rent', text:"The flat in Braamfontein is R5,200. I'm working overseas so I can't do a viewing. Pay the deposit and admin fee today and I'll courier the keys."},
  {label:'A job that wants money from me', intent:'job', text:"Congratulations, you have been shortlisted for a retail cashier job. Pay R350 training and uniform fee to confirm your spot by today."},
  {label:'A supplier changed bank details', intent:'business', text:"Please note our bank details have changed. Use the new account number for this month's invoice. Kindly pay urgently to avoid delays."}
];

/** The three things RedFlaq checks. People come first: the public-record check is where RedFlaq started. */
export const DOORS = [
  {id:'person', icon:'user-search', b:'Check a person', s:'Look up a name in police, court and government records. They are never told.', price:'R99'},
  {id:'message', icon:'message-square-text', b:'Check a message', s:'Paste a chat, an SMS or an advert. We show you the tricks in it.', price:'Free'},
  {id:'document', icon:'file-search', b:'Check a payment slip', s:'Proof of payment or proof of address. The file stays on your phone.', price:'Free'}
];

export const INTENTS = [
  {id:'pay', icon:'shopping-bag', cls:'', b:'I am buying something', s:'From someone online, on Facebook or WhatsApp'},
  {id:'receive', icon:'receipt', cls:'a', b:'Someone says they paid me', s:'They sent a payment slip or a screenshot'},
  {id:'rent', icon:'key-round', cls:'', b:'I want to rent a place', s:'A room, a flat or a house'},
  {id:'hire', icon:'wrench', cls:'t', b:'I am hiring someone', s:'A nanny, driver, builder or cleaner'},
  {id:'meet', icon:'map-pin', cls:'t', b:'I am meeting a stranger', s:'To buy, sell, see a place, or a date'},
  {id:'job', icon:'briefcase', cls:'a', b:'I got a job offer', s:'Be careful if they ask you for money'}
];

const EXAMPLE = 'Example story to show how this trick works. Not a real case.';
export const SIGNALS = [
  {cat:'Buying', img:IMG.marketplace, alt:'Two people exchanging a camera in a parking lot at dusk', title:'A screenshot is not money.', story:'Lerato sold her camera online. The buyer showed her a payment slip on his phone and said the money would show tomorrow. She gave him the camera. The money never came.', lesson:'Only trust money you can see in your own bank app. A slip, a screenshot or an SMS can be made on any phone in a minute.', src:EXAMPLE, intent:'receive'},
  {cat:'Renting', img:IMG.rental, alt:'A young man in an empty apartment doorway looking at his phone', title:'No viewing, no deposit.', story:'Sipho found a cheap flat near campus. The "landlord" said he was overseas and could not show it, but would send the keys after the deposit. Sipho paid. The flat belonged to someone else.', lesson:'Never pay for a place you have not seen with your own eyes, or on a live video call with the agent there.', src:EXAMPLE, intent:'rent'},
  {cat:'People', img:IMG.meet, alt:'A woman on a busy street checking her phone', title:'Check the person, not only the deal.', story:'Nomsa needed a driver for her children. Before he started, she looked up his name in public records. Nothing came up, so she also phoned his last two employers. Both said he was good.', lesson:'A name check tells you if there is a public record. Phoning references tells you the rest. Do both.', src:EXAMPLE, intent:'person'},
  {cat:'Payments', img:IMG.payment, alt:'A woman in a small shop at night looking at her phone', title:'The bank does not check the name.', story:'Thabo paid a seller using the name the seller gave him. The account belonged to someone else. The bank could not stop it.', lesson:'When you pay, the bank does not check that the account name matches the person you think you are paying. Check the person first.', src:EXAMPLE, intent:'pay'},
  {cat:'Jobs', img:IMG.payment, alt:'A person in a shop looking at a phone', title:'Real jobs do not charge you.', story:'Zanele got a message saying she was picked for a cashier job. She only had to pay R350 for training and a uniform. After she paid, the number stopped answering.', lesson:'A real employer pays you. They never ask you to pay to get the job.', src:EXAMPLE, intent:'job'},
  {cat:'Safety', img:IMG.meet, alt:'A woman on a busy street checking her phone', title:'Meet where cameras are.', story:'Ayanda was selling a phone. The buyer asked to meet at a quiet house. She said no, met him at a busy shopping centre instead, and told her sister where she was.', lesson:'For a handover, a viewing or a first date: pick a busy public place, tell someone, and set a safety timer.', src:EXAMPLE, intent:'meet'}
];

/**
 * The original RedFlaq background check: a confidential look-up of a person's name in public records.
 * Country content (South Africa). Sources match /sources (src/pages/DataSources.tsx).
 */
export const PERSON_CHECK = {
  country:'South Africa',
  price:'R99',
  sources:[
    {icon:'siren', b:'Police wanted list', s:'Is this person wanted by the police?', from:'South African Police Service (SAPS)'},
    {icon:'scale', b:'Court cases', s:'Has this person been named in a criminal court judgment?', from:'SAFLII, the free library of South African court judgments'},
    {icon:'newspaper', b:'Government Gazette', s:'Has a court declared this person bankrupt, or made a fraud-related order against them?', from:'Government Gazette legal notices'},
    {icon:'globe', b:'World watch lists', s:'Is this person on an international list of sanctions, wanted people or people linked to corruption?', from:'OpenSanctions, 80+ international lists'},
    {icon:'shield-alert', b:'Sex offender register', s:'Not open to the public yet. We will add it only when the law allows.', from:'National Register for Sex Offenders', pending:true}
  ],
  need:[
    ['Their full name','First name and surname, as on their ID. This is the only thing you must give.'],
    ['Their date of birth','Helps us find the right person when many people share a name.'],
    ['Their province','Optional. Helps narrow it down.']
  ],
  limits:[
    ['No record does not mean safe.','Many crimes never reach court, and some records are not public. Still phone references and meet in a safe place.'],
    ['Same name does not mean same person.','Look at the date of birth and other details before you decide anything.'],
    ['It does not check an ID, a face or a payment.','It only looks at public records about a name.'],
    ['Use it to stay safe, not to hurt anyone.','Do not share, shame or threaten anyone with a result. That can be against the law.']
  ]
};
