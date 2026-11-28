# RedFlaq Product Constitution

Status: founder-approved direction, version 1.0, 28 November 2026
Owners: Nthabiseng Montsho (Co-founder and CEO), McKevin Ayaba (Co-founder and CPO)

This is the permanent product specification for RedFlaq. Every engineering session, every milestone and every pull request must be checked against it. Where code, older documents, README.md, roadmap.md or earlier instructions conflict with this file, this file wins. Only the founders can change it, and every change needs a dated entry in the change log at the end.

This document describes the full intended product. It is not a claim that every capability exists today. Section 14 records what is actually true in the code.

---

## 1. Global identity

| Dimension | Decision |
|---|---|
| Brand identity | Global |
| Origin | Africa |
| Initial development, pilot and validation | South Africa only |
| Expansion | Africa and beyond |
| Category | AI-powered trust and decision assurance |
| Audience | Individuals, businesses and institutions |
| Consumer access | Free |
| Revenue | Business and institutional services |

Rules:

- RedFlaq is a global AI-powered trust and decision assurance platform that originates in Africa.
- Do not position RedFlaq as only South African or only African.
- Universal consumer messaging stays geographically neutral. A person in Kenya, Cameroon, Nigeria, India, the United Kingdom or the United States should not feel the app was built only for South Africans.
- South Africa appears only where it is geographically relevant: emergency resources, document formats, legislation, financial institutions, verification coverage and local fraud patterns. That content must be accurate for the country it describes.

## 2. Brand

- Primary slogan: **Before You Trust, RedFlaq First.**
- Supporting tagline: **Check anything. Understand the risks. Know your next step.**
- Primary consumer action (button and verb): **RedFlaq it**
- Consumer positioning: **Your everyday AI trust companion.**

## 3. Mission

Help individuals and businesses investigate information before they make consequential decisions.

RedFlaq answers one question: does the information I have received deserve my trust, what evidence exists, what is still uncertain, and what should I do next?

RedFlaq is not a scam checker, a criminal background checking service, a women's safety app or a social network. It is an everyday trust and decision assurance layer.

| From | To |
|---|---|
| Criminal background checking | Everyday decision assurance |
| Women's safety application | Universal trust platform with a protected women's safety mission |
| South African scam checker | Global AI intelligence and forensic platform |
| Pay per search | Free consumer intelligence |
| Search for a person | Investigate information, documents and situations |
| Reactive fraud detection | Prevention, verification, protection and recovery |

## 4. Product ecosystem

One shared **RedFlaq AI Trust Engine** and one unified application power every capability.

| Capability | Scope |
|---|---|
| Message Intelligence | WhatsApp, SMS, email, suspicious conversations and offers |
| Document Intelligence | Authenticity assessment across financial, official and commercial documents |
| RedFlaq X-Ray | Digital manipulation, provenance and forensic evidence |
| Payment Intelligence | Payment confirmations, proof of payment, invoices, supplier banking changes |
| Deal Guard | Protection throughout buying, selling, renting and hiring, persisted per deal |
| Relationship Intelligence | Coercion, manipulation, controlling behaviour and safeguarding |
| Identity Intelligence | Consent-based identity and credential verification through licensed providers only |
| RedFlaq Safe | GBV support, Safety Journal, Affidavit Builder, confidential documentation |
| Meet Safe | Meeting plans and check-ins for handovers, viewings and dates |
| RedFlaq Recover | Practical incident response and recovery guidance |
| Family Shield | Voluntary protection and trusted contact support |
| RedFlaq Signals | Reviewed global and local intelligence in an immersive vertical feed |
| Intelligent Search | Search across Signals, guidance and checks, falling back to "RedFlaq it" |
| RedFlaq Business | Institutional fraud prevention, case management, audit trails and APIs |
| Global intelligence infrastructure | Country-configurable knowledge, languages, documents, currencies, verification sources and safety resources |

## 5. Universal input

Users should progressively be able to submit text, messages, links, screenshots, photographs, original PDF documents, other supported document formats, voice notes, transaction descriptions and personal safety concerns.

- The engine classifies the input and routes it to the right intelligence workflow (message, document, payment, deal, relationship, safety).
- Never present an unsupported input type as operational. If voice or a document format is not live, the UI says so or hides the option.
- A personal safety concern always routes to RedFlaq Safe resources first, even when AI is unavailable.

## 6. Document Intelligence and X-Ray

These are core strategic capabilities, not add-ons.

Document categories to support progressively:

- proof of payment and transaction confirmations
- proof of residence and address
- bank statements and payslips
- invoices, quotations and receipts
- employment and academic documents
- passports, permits and identity documents
- municipal accounts and utility bills
- property, vehicle and ownership documents
- business registration and tax documents
- legal, medical and insurance documents
- screenshots, photographs and digital communications

Method. Do not just send a document to a vision model and ask whether it looks fake. Combine, progressively:

1. Original file inspection (the uploaded original, never only a recompressed copy, kept for forensic steps).
2. Metadata extraction (PDF producer and creator, XMP, incremental updates, EXIF, timestamps).
3. Document structure inspection (PDF object tree, fonts, layers, edited text objects, revision history).
4. OCR and field extraction.
5. Financial and internal consistency (balances, totals, dates, reference formats, bank-specific layouts).
6. Provenance (C2PA or content credentials where present).
7. Specialist detectors (image manipulation, AI generation), recorded with detector name and version.
8. Independent verification through authorised sources where available.

Investigate evidence of AI generation, Adobe Photoshop and Acrobat, Canva, PDF editors, online editors, mobile editing apps and unknown manipulation methods.

Hard rules:

- Never promise universal fraud detection. No single technology can detect every fraudulent document, and the UI must say so.
- Never treat legitimate software use as proof of fraud. "Exported from Canva" or "saved in Acrobat" is an observation, not a verdict.
- Never confirm that a payment has settled from a submitted document. Only the user's own bank or app confirms funds.
- Never treat address existence as proof of residency.
- Every forensic finding records which method produced it. A model opinion is labelled as a model opinion.

## 7. Global intelligence architecture

- Separate universal AI reasoning from country-specific intelligence.
- Country packs are configuration, not forks. Each pack can define: languages, currency, document formats, financial institutions, address conventions, safety and emergency resources, regulations and privacy law, verification providers, local fraud patterns and Signals.
- South Africa is the first country pack. Universal prompts and UI must not hard-code South African context; they load it from the active country pack.
- Country selection uses user choice or coarse signals (locale, phone prefix). Do not require precise location tracking for general checks.
- Never claim verification coverage in a country without a live provider for that country.
- When no country pack exists, show universal guidance and a generic "contact local emergency services" message rather than another country's numbers.

## 8. Evidence integrity

Every Evidence Card shows, in this order:

1. What we noticed
2. What we independently verified (empty is allowed and must say so)
3. What remains unknown
4. What to do next
5. Available actions

Prohibited:

- fabricated or implied verification
- misleading safety guarantees
- numerical personal danger scores (including 0 to 100 risk scores about people)
- blanket PROCEED, GREEN, CLEAR or SAFE classifications
- silent substitution of preliminary pattern matching for completed AI analysis; the card must say which engine produced the result and whether AI analysis completed

## 9. Safety mission

- GBV and GBVF prevention remain protected strategic priorities.
- Preserve the Safety Journal, Affidavit Builder, behavioural guidance and confidential support resources.
- Develop Relationship Intelligence, trusted contact services and recovery workflows progressively.
- Keep Quick Exit on every screen.
- Do not simulate emergency response. A local timer is a reminder, not an alert service, until a real messaging service is configured and tested.
- Do not enable unauthorised surveillance, covert tracking or checks that notify or expose the person being checked.

## 10. Consumer and commercial model

Individuals: free. General AI checks, document intelligence, Signals, safety guidance and recovery assistance.

Businesses and institutions: paid. Advanced forensic workflows, bulk document processing, commercial verification, case management, audit trails, APIs, licensing and partnerships.

Target commercial segments: banks, fintechs, property agencies, insurers, recruitment agencies, universities, SMEs, marketplaces, telecoms, and institutions handling procurement or customer onboarding.

Rules:

- No mandatory consumer subscriptions and no per-check consumer charges.
- Retire the legacy R99 consumer check responsibly: preserve historical payments, receipts, records and customer entitlements (unused credits must remain usable or be refunded), and remove new R99 calls to action.
- Specialist verification costs and commercial pricing are unvalidated. Do not activate any commercial price, badge or billing without founder approval.

## 11. Approved user experience

- The original RedFlaq App Prototype ZIP and Lovable's implemented visual experience are the design authority.
- Preserve the approved logo, typography, colours, photography, responsive layouts, mobile footer navigation (Home, Signals, Check, Safe, You), top navigation with EN and Quick Exit, horizontal filters (For You, Global, Payments, Documents, Relationships, Safety), desktop sidebar, contextual right rail and the immersive vertical Signals feed.
- Do not replace the approved homepage with an alternative design.
- Daily use comes from practical utility, timely intelligence and real problems, not artificial engagement. No likes, follower counts, streaks or infinite feeds designed to hold attention.

## 12. Engineering governance

- Claude Code is the principal engineering environment.
- GitHub (`mckevinayaba/redflaq`) is the authoritative source.
- Lovable is the independent QA, preview and controlled publishing environment.
- One application, one design system, one intelligence architecture. No parallel homepages, check pages or engines.
- Use isolated development and test data. Preserve existing records. Protect sensitive user information.
- Each pull request states which sections of this constitution it advances and updates the capability matrix in section 14.

Requires separate founder approval, every time:

- production deployment
- database migrations
- external service expenditure or new paid providers
- major visual redesign
- activating pricing, badges, verification invitations or outbound messaging

## 13. Delivery order (proposed for founder confirmation)

The ecosystem is broad, so it ships in stages. Each stage must be operational and tested before the next stage is marketed.

| Stage | Focus | Capabilities |
|---|---|---|
| 1. Pilot core (South Africa) | Daily trust decisions | Message Intelligence, Payment Intelligence (proof of payment, supplier bank changes), Deal Guard v1, Safe, Meet Safe, Recover, Signals, Intelligent Search, free consumer transition, global copy and SA country pack |
| 2. Forensics and first revenue | Documents and business | Document Intelligence and X-Ray v1 (metadata, structure, OCR, consistency), RedFlaq Business pilot (case management, audit trail) |
| 3. Verified trust | Consent and protection | Identity Intelligence via licensed provider, trusted contact messaging, Family Shield, Relationship Intelligence v2 |
| 4. Expansion | Global | Second and third country packs, languages, APIs and licensing |

## 14. Capability matrix

Status definitions:

- **Operational and tested**: deployed, working end to end, with tests or recorded QA.
- **Implemented**: working in code and in preview, not yet validated in production.
- **Partially implemented**: some of the capability exists; important parts are missing.
- **Integration dependent**: code exists or is ready, but needs an external service, key or provider.
- **Planned**: specified here, not built.
- **Blocked**: cannot proceed without a founder decision or external dependency.

Never mark interface completion as functional completion, or code integration as operational deployment.

Baseline recorded from `main` at commit `62b5750` (28 November 2026, after Milestones A and B, PR #6):

| Capability | Status | Evidence in the code |
|---|---|---|
| Approved visual experience | Implemented | `src/prototype/*` shell, mobile dock, desktop rail, Signals feed |
| Global brand messaging | Partially implemented | Prototype copy neutralised in PR #6; `index.html` title and meta, README.md, About, SafetyTips, ConversationGuide and BlogArticle still say South African, women, public records and R99 |
| Global country intelligence architecture | Planned | No country pack layer; SA helplines hard-coded in `PrototypeApp.tsx` Safe view and `src/data/helpResources.ts` |
| AI Trust Engine | Integration dependent | `supabase/functions/analyse-trust` via Lovable AI gateway or Anthropic; system prompt is South Africa-specific; deployment and validation outstanding |
| Message Intelligence | Partially implemented | Local regex engine `src/prototype/engine.ts` (tests in `engine.test.ts`) plus `analyse-trust` text and screenshot analysis |
| Intelligent Search | Partially implemented | Mobile search overlay over Signals; no search over checks or guidance |
| Document Intelligence | Planned | Screenshot analysis only; no PDF or original-file handling (images resized client-side to under 800 KB) |
| RedFlaq X-Ray | Planned | No metadata, structure or detector code |
| Payment Intelligence | Partially implemented | Proof-of-payment and supplier bank-change patterns in the local engine only |
| Deal Guard | Partially implemented | Local saved deals with opt-in persistence; no persistent or shared deal record |
| Relationship Intelligence | Partially implemented | Behavioural signal page and guides; no dedicated engine workflow |
| Identity Intelligence | Blocked | No licensed provider; invitations disabled by AGENTS.md rule |
| RedFlaq Safe | Implemented | Safe view, Safety Journal, Affidavit Builder, Quick Exit |
| Meet Safe | Implemented (local only) | Local timer and copyable plan; no automatic alerts |
| Trusted contact automation | Blocked | Needs a configured messaging service |
| Family Shield | Planned | Not started |
| RedFlaq Recover | Partially implemented | Recover sheet with guidance; no case workflow |
| RedFlaq Signals | Partially implemented | Static curated Signals in `src/prototype/data.ts`; no review pipeline or country targeting |
| Free consumer model transition | Partially implemented | Free checks in prototype; R99 Yoco, PayFast and Stripe checkout still live with R99 CTAs across legacy pages |
| Institutional revenue infrastructure | Blocked | Needs approved pricing and team service configuration |
| Voice notes | Blocked | Needs a configured speech service |

### Known conflicts with this constitution (fix in upcoming milestones)

1. `src/utils/riskScoring.ts` produces a 0 to 100 score and `CLEAR` / `GREEN` levels for people, and README.md advertises them. This conflicts with section 8. Retire it from user-facing surfaces; keep historical records readable.
2. `analyse-trust` uses verdict `PROCEED_WITH_CARE` and a prompt that begins "You help South Africans". Move country context into the SA country pack and review the verdict label against section 8.
3. `index.html` metadata and JSON-LD describe a South African R99 criminal record search for women. Replace with global positioning (section 1 and 2).
4. AGENTS.md says to preserve "R99 Yoco checks". Read this as preserving historical payments and entitlements (section 10), not continuing to sell new consumer checks.
5. Public-record person search (SAPS, SAFLII, Gazette importers) remains in the codebase. Its future role (retired, business-only under consent, or kept) needs a founder and legal decision before more work.

## 15. Open founder decisions

- Confirm the delivery order in section 13.
- Decide the future of public-record person search (conflict 5).
- Approve the legacy R99 retirement plan, including what happens to unused credits.
- Approve the first business pilot offer and price.
- Confirm the second country pack target.

## Change log

| Date | Change | Approved by |
|---|---|---|
| 2026-11-28 | Version 1.0 consolidated from founder decisions; baseline capability matrix recorded at `62b5750` | Founders (pending sign-off on this pull request) |
