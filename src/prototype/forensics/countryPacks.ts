// Country intelligence for Document Check (constitution section 7).
// Universal logic lives in inspect.ts; anything country-specific lives here.

export interface CountryPack {
  code: string;
  name: string;
  currencyPatterns: RegExp[];
  banks: string[];
  /** Typical maximum age institutions accept for proof of residence. */
  residenceMaxAgeDays: number;
  confirmPaymentStep: string;
  reportStep: string;
}

const amount = String.raw`\d{1,3}(?:[ ,\u00a0]?\d{3})*(?:[.,]\d{2})?`;

export const ZA: CountryPack = {
  code: 'ZA',
  name: 'South Africa',
  currencyPatterns: [new RegExp(String.raw`(?:\bZAR|\bR)\s?(${amount})\b`, 'g')],
  banks: ['Absa', 'FNB', 'First National Bank', 'Standard Bank', 'Nedbank', 'Capitec', 'TymeBank', 'Discovery Bank', 'African Bank', 'Investec', 'Bidvest Bank', 'Old Mutual'],
  residenceMaxAgeDays: 92,
  confirmPaymentStep: 'Open your own banking app and confirm the money shows as available in your account. Do not rely on the document, an SMS or an email.',
  reportStep: 'If you think the document is fake, keep a copy, do not hand anything over, and report it to the platform, your bank and the police.',
};

/** Universal fallback when no country pack is selected. */
export const UNIVERSAL: CountryPack = {
  code: 'XX',
  name: 'Universal',
  currencyPatterns: [new RegExp(String.raw`(?:[$€£₦₹]|\bUSD|\bEUR|\bGBP|\bKES|\bNGN|\bZAR|\bR)\s?(${amount})\b`, 'g')],
  banks: [],
  residenceMaxAgeDays: 92,
  confirmPaymentStep: 'Open your own banking or payment app and confirm the money shows as available. Do not rely on the document, an SMS or an email.',
  reportStep: 'If you think the document is fake, keep a copy, do not hand anything over, and report it to the platform, your bank and local police.',
};

export const PACKS: Record<string, CountryPack> = { ZA, XX: UNIVERSAL };
