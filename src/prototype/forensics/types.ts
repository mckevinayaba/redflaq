// RedFlaq Document Check: shared types.
// Constitution sections 8 (Evidence Card) and 9 (Document Intelligence).

/** The four permanent assessment states (constitution 8.2). */
export type AssessmentState = 'stop' | 'pause' | 'none_found' | 'insufficient';

export const STATE_LABEL: Record<AssessmentState, string> = {
  stop: 'Stop and verify',
  pause: 'Pause and check',
  none_found: 'No known warning patterns identified',
  insufficient: 'Insufficient information',
};

export type DocKind = 'proof_of_payment' | 'proof_of_residence' | 'bank_statement' | 'payslip' | 'invoice' | 'unknown';

export const DOC_KIND_LABEL: Record<DocKind, string> = {
  proof_of_payment: 'Proof of payment',
  proof_of_residence: 'Proof of residence or address',
  bank_statement: 'Bank statement',
  payslip: 'Payslip',
  invoice: 'Invoice',
  unknown: 'Document',
};

export type Severity = 'strong' | 'medium' | 'info';

/** Which method produced a finding (constitution 9.3: every finding records its method). */
export type Method = 'file_type' | 'hash' | 'pdf_metadata' | 'pdf_structure' | 'image_metadata' | 'provenance' | 'text_consistency' | 'user_comparison';

export const METHOD_LABEL: Record<Method, string> = {
  file_type: 'What kind of file it is',
  hash: 'File code',
  pdf_metadata: 'Hidden details inside the PDF',
  pdf_structure: 'How the PDF was saved',
  image_metadata: 'Hidden details inside the picture',
  provenance: 'Labels that say how the picture was made',
  text_consistency: 'The words and numbers on it',
  user_comparison: 'Compared with what you told us',
};

export interface Finding {
  id: string;
  severity: Severity;
  method: Method;
  /** Plain-language observation. Never an accusation. */
  text: string;
  /** Raw evidence, for example the producer string or the date found. */
  evidence?: string;
}

export interface PdfInfo {
  info: Record<string, unknown>;
  xmp: string | null;
  text: string;
  pages: number;
  encrypted?: boolean;
}

/** Injected so the same engine runs in the browser and in tests. */
export type PdfReader = (bytes: Uint8Array) => Promise<PdfInfo>;

export interface CheckInput {
  bytes: Uint8Array;
  fileName: string;
  /** What the user says the document is, if they chose. */
  claimedKind?: DocKind;
  /** Optional: the amount the user was told was paid, e.g. "6500". */
  expectedAmount?: string;
  /** Optional: the name the user expects on the document. */
  expectedName?: string;
  /** Reference time, injectable for tests. */
  now?: Date;
}

export interface DocumentReport {
  state: AssessmentState;
  stateLabel: string;
  /** Constitution 8.2: always label the engine. */
  engineLabel: string;
  kind: DocKind;
  kindLabel: string;
  fileName: string;
  fileType: string;
  sizeBytes: number;
  sha256: string;
  pages?: number;
  noticed: Finding[];
  verified: string[];
  unknown: string[];
  nextSteps: string[];
  limitations: string;
  checkedAt: string;
}
