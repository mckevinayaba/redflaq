# Capability Matrix

Linked from REDFLAQ_PRODUCT_CONSTITUTION.md section 19. Update in every pull request that changes a capability. Routine status updates do not need founder approval.

## Status definitions

- **Operational and tested**: deployed, working end to end, with tests or recorded QA.
- **Implemented**: working in code and preview, not yet validated in production.
- **Partially implemented**: some of the capability exists; important parts are missing.
- **Integration dependent**: code exists or is ready, but needs an external service, key or provider.
- **Planned**: specified, not built.
- **Blocked**: needs a founder decision or external dependency.

Interface completion is not functional completion. Code integration is not operational deployment.

## Baseline

Recorded from `main` at commit `62b5750` (28 November 2026, after Milestones A and B, PR #6).

| Capability | Stage | Status | Evidence in the code |
|---|---|---|---|
| Approved visual experience | All | Implemented | `src/prototype/*` shell, mobile dock, desktop rail, Signals feed |
| Global brand messaging | 1 | Partially implemented | Prototype copy neutralised in PR #6; `index.html` title, meta and JSON-LD, README.md, About, SafetyTips, ConversationGuide and BlogArticle still say South African, women, public records and R99 |
| Country intelligence configuration | 1 | Planned | No country layer; SA helplines hard-coded in `PrototypeApp.tsx` Safe view and `src/data/helpResources.ts` |
| AI Trust Engine | 1 | Integration dependent | `supabase/functions/analyse-trust` via Lovable AI gateway or Anthropic; prompt is South Africa-specific; deployment and validation outstanding |
| Message Intelligence | 1 | Partially implemented | Local rules in `src/prototype/engine.ts` (tests in `engine.test.ts`) plus `analyse-trust` text and screenshot analysis |
| Payment Intelligence and proof of payment | 1 | Partially implemented | Proof-of-payment and supplier bank-change rules in local engine only; no document analysis |
| Proof of residence and address | 1 | Planned | Not started |
| Document metadata and consistency | 1 | Planned | No original-file handling; images resized client-side to under 800 KB before upload |
| Intelligent Search | 1 | Partially implemented | Mobile overlay searching Signals; no guidance or services index |
| Reviewed Signals | 1 | Partially implemented | Static Signals in `src/prototype/data.ts`; no review workflow or country targeting |
| RedFlaq Safe | 1 | Implemented | Safe view, Safety Journal, Affidavit Builder, Quick Exit |
| Meet Safe | 1 | Implemented (local only) | Local timer and copyable plan; no automatic alerts |
| RedFlaq Recover | 1 | Partially implemented | Recover sheet with guidance; no case workflow |
| Free consumer model transition | 1 | Partially implemented | Free checks in prototype; R99 Yoco, PayFast and Stripe checkout still live with R99 prompts on legacy pages |
| RedFlaq X-Ray (advanced) | 2 | Planned | No metadata, structure or detector code |
| Persistent Deal Guard | 2 | Partially implemented | Local saved deals with opt-in persistence; no persistent or shared deal record |
| RedFlaq Business, case management, audit trails | 2 | Blocked | Needs approved pricing and team configuration |
| Identity Intelligence | 3 | Blocked | No approved provider |
| Trusted contact messaging | 3 | Blocked | Needs a configured messaging service |
| Family Shield | 3 | Planned | Not started |
| Relationship Intelligence (advanced) | 3 | Partially implemented | Behavioural signal page and guides; no engine workflow |
| Voice notes | 1 to 3 | Blocked | Needs a configured speech service |
| Intelligence registries | 1 | Planned | Patterns are inline regex in `engine.ts`; no registry files |
| AI spending controls | 1 | Planned | No caps or rate limits found |

## Known conflicts with the constitution

| # | Conflict | Constitution | Action |
|---|---|---|---|
| 1 | `src/utils/riskScoring.ts` produces a 0 to 100 score with CLEAR and GREEN levels for people; README.md advertises it | 8.3, 13 | Remove from user-facing surfaces; keep historical reports readable |
| 2 | `analyse-trust` uses STOP, PAUSE, PROCEED_WITH_CARE; local engine and UI use other labels | 8.2 | Adopt the four permanent states everywhere, including saved and exported results |
| 3 | `analyse-trust` prompt begins "You help South Africans" | 1, 7 | Move country context into the SA country pack |
| 4 | `index.html` metadata and JSON-LD describe an SA R99 criminal record search for women | 1, 2 | Replace with global positioning |
| 5 | AGENTS.md says to preserve "R99 Yoco checks" | 14 | Interpreted as preserving historical payments and entitlements only |
| 6 | Public record person search (SAPS, SAFLII, Gazette importers) remains a consumer feature | 13 | Retire as primary experience; preserve records |
| 7 | Screenshot and document inputs share one image path that recompresses originals | 9.2 | Build a separate forensic pipeline that keeps the original |
