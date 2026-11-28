# Document Check evaluation results

Run on 2026-11-28 against 25 synthetic documents. These are documents we generated, not real fraud cases.

- Fakes caught (Stop or Pause): 13 of 14
- Genuine documents wrongly flagged: 1 of 7
- Unreadable files honestly marked "Insufficient information": 4 of 4

| File | Category | Truth | Result | Main reason |
|---|---|---|---|---|
| pop_genuine_fnb.pdf | Proof of payment | genuine | No known warning patterns identified | producer |
| pop_genuine_capitec.pdf | Proof of payment | genuine | No known warning patterns identified | producer |
| pop_genuine_standardbank_fee.pdf | Proof of payment | genuine | No known warning patterns identified | producer |
| pop_genuine_amount_entered.pdf | Proof of payment | genuine | No known warning patterns identified | producer |
| pop_canva.pdf | Proof of payment | tampered | Pause and check | tool_Canva |
| pop_edited_ilovepdf.pdf | Proof of payment | tampered | Stop and verify | edited_with_tool |
| pop_future_dated.pdf | Proof of payment | tampered | Stop and verify | future_date |
| pop_scheduled.pdf | Proof of payment | tampered | Pause and check | pending_words |
| pop_amount_mismatch.pdf | Proof of payment | tampered | Pause and check | amount_mismatch |
| pop_word.pdf | Proof of payment | tampered | Pause and check | tool_Microsoft Word |
| pop_photoshop_pending.pdf | Proof of payment | tampered | Stop and verify | tool_Adobe Photoshop |
| pop_wrong_amount_entered.pdf | Proof of payment | tampered | Pause and check | expected_amount |
| pop_renamed_image.pdf | Proof of payment | tampered | Stop and verify | type_mismatch |
| pop_forgery_clean.pdf | Known limits | tampered | No known warning patterns identified | producer |
| pop_genuine_annotated.pdf | Known limits | genuine | Pause and check | edited_after_creation |
| por_genuine_municipal.pdf | Proof of residence | genuine | No known warning patterns identified | producer |
| por_genuine_lease_word.pdf | Proof of residence | genuine | No known warning patterns identified | tool_Microsoft Word |
| por_stale.pdf | Proof of resistance | tampered | Pause and check | stale_residence |
| por_edited_canva.pdf | Proof of residence | tampered | Stop and verify | edited_with_tool |
| screenshot_clean.png | Images and unreadable files | unreadable | Insufficient information | no_exif |
| screenshot_photoshop.jpg | Images and unreadable files | tampered | Pause and check | tool_Adobe Photoshop |
| photo_phone.jpg | Images and unreadable files | unreadable | Insufficient information | image_source |
| ai_generated.png | Images and unreadable files | tampered | Stop and verify | ai_marker |
| scanned_no_text.pdf | Images and unreadable files | unreadable | Insufficient information | producer |
| encrypted.pdf | Images and unreadable files | unreadable | Insufficient information | encrypted |

---

## Phase H: Independent verification and release readiness report

**Date:** 2026-11-28  
**Branch:** `feature/document-check`  
**Commits reviewed:** `14a5ab5` (top) through `62b5750` (Milestone A+B merge base)

---

### Original reported baseline

- 52 passing automated tests
- 25 synthetic document fixtures
- 13 of 14 fake documents detected
- 1 of 7 genuine documents incorrectly flagged
- 4 of 4 unreadable documents correctly classified as Insufficient Information

### Independently reproduced baseline

**Result: Confirmed exactly.**

Command: `npm ci && npm test`

```
Test Files  2 passed (2)
Tests  52 passed (52)
Duration  ~1.0s
```

Evaluation output matches the reported baseline in every row. No discrepancies.

---

### Phase B: Constitution compliance

Reviewed `inspect.ts`, `editors.ts`, `textChecks.ts`, `countryPacks.ts` and `DocumentCheck.tsx` against the constitution's document intelligence requirements.

| Requirement | Status | Notes |
|---|---|---|
| Editor name alone never produces Stop | ✓ Pass | Design/pdf_editor tools add `medium` severity. Stop requires `strong` or two `medium`. Canva alone = Pause. |
| Document never represented as proof money transferred | ✓ Pass | "What was verified" section explicitly states nothing about payment was confirmed. Disclaimer added. |
| Proof of address never represented as proof of residency | ✓ Pass | Unknown always includes "Whether this person actually lives at this address." |
| Every card includes "Preliminary file inspection on this device. Not an AI analysis." | ✓ Pass | `ENGINE_LABEL` constant used in every report. |
| Missing metadata not automatically fraud evidence | ✓ Pass | `no_metadata` and `no_exif` are `info` severity, never `medium` or `strong`. |
| Unsupported/encrypted/unreadable → Insufficient Information | ✓ Pass | Correctly handled for all 4 unreadable fixtures. |
| Evidence Cards distinguish observations from inferred risks | ✓ Pass | Separate "What we noticed", "What was verified", "Still unknown" sections. |
| Warnings understandable to ordinary consumers | ✓ Pass | Plain language. Each finding explains the innocent case alongside the warning. |
| No document content transmitted to external services | ✓ Pass | All processing is local. No network calls for document analysis. |
| No unnecessary retention | ✓ Pass | Report state only; no document bytes stored after processing. |

No changes required for constitution compliance.

---

### Phase C: Detection failure investigation

#### Missed fake: `pop_forgery_clean.pdf`

| Item | Detail |
|---|---|
| Expected | Stop and verify or Pause and check |
| Actual | No known warning patterns identified |
| Reason | The forgery was constructed from scratch using iText with the same producer and creator strings as genuine FNB documents, a consistent timestamp and plausible payment data. No structural edit traces exist. |
| Classification | **Inherent limitation of preliminary file inspection.** This case is explicitly documented in the spec as a known limit. Detecting a clean rebuild requires AI content analysis against a database of genuine document templates — which is out of scope for this phase and requires separate founder approval. |
| Proposed correction | None technically justified at this phase. The existing "Still unknown" section correctly states: "A forgery made from scratch can pass every check here. A clean result is not a guarantee." |
| Effect on other results | No change. |

#### False positive: `pop_genuine_annotated.pdf`

| Item | Detail |
|---|---|
| Expected | No known warning patterns identified (genuine document) |
| Actual | Pause and check |
| Reason | The genuine bank statement was re-saved in Adobe Acrobat Pro 2 hours after original creation. This creates an incremental update (second `%%EOF`) with a later modification date. The engine correctly identifies both signals and raises `edited_after_creation` as a medium finding. |
| Classification | **Inherent limitation.** The file inspection cannot distinguish between a user legitimately annotating a statement and a fraudster changing the amount. The finding text already acknowledges the innocent case: "That can be innocent (for example adding a note or a signature)." |
| Proposed correction | None technically justified. Lowering the severity would suppress a genuinely useful signal for cases where modification time and structure both point to editing. The finding's balanced language is the appropriate handling. |
| Effect on other results | No change. |

**Summary:** Both failures are inherent limitations of on-device file inspection without AI content analysis. They are pre-documented in the spec and in the fixture manifest. The existing "Still unknown" section and limitations disclaimer appropriately communicate these boundaries to consumers.

---

### Changes made

#### Phase F: Private consumer feedback (implemented)

**File modified:** `src/prototype/DocumentCheck.tsx`

Added on-device feedback to every Document Check result:

- Three options: "Yes", "No, it was genuine", "No, it was fake"
- Stored in `localStorage` under key `rf2-doc-feedback` as an array of objects
- Each record contains: `{timestamp, state, kind, sha256prefix (first 16 chars), feedback}`
- **No document content is stored.** No text, names, amounts, account numbers or addresses.
- Maximum 100 feedback records kept (oldest dropped first)
- Clear option removes all stored feedback from the device
- Graceful fallback: `localStorage` read/write wrapped in try/catch; feature fails silently if unavailable (private mode, blocked storage)
- Feedback is never transmitted to any server

#### Phase G: Global architecture (implemented)

**File modified:** `src/prototype/DocumentCheck.tsx`

Changed the country pack used by the Document Check engine from `ZA` (South Africa) to `UNIVERSAL`. 

- `UNIVERSAL` pack recognises: USD, EUR, GBP, KES, NGN, ZAR and R currency patterns
- `UNIVERSAL` pack uses geographically neutral step language
- `UNIVERSAL` pack has an empty banks list (SA bank name detection from document text is not applied universally)
- The ZA pack remains in `countryPacks.ts` for future country-selection UI when geolocation is approved
- South African documents are still processed correctly: ZAR and R amounts are still detected; only the bank name registry and country-specific step text are removed from the universal flow

---

### Updated test results after changes

Command: `npm ci && npm test && npm run build`

```
Test Files  2 passed (2)
Tests  52 passed (52)
Build  ✓ built in ~12s (no errors)
```

**Evaluation results: unchanged.** The UNIVERSAL pack does not alter the detection logic used in the 25 synthetic fixtures (which include R-prefixed amounts, detected correctly by UNIVERSAL's currency patterns). No regression.

---

### Known limitations

1. **Text inside images and screenshots cannot be read.** The AI engine would be needed. This is out of scope and requires separate founder approval and consumer consent.
2. **A clean forgery built to match a genuine bank template is undetectable.** File inspection cannot substitute for contacting the bank directly.
3. **Genuine documents re-saved in PDF readers may receive a Pause result.** The finding text explains this clearly.
4. **No bank or municipality confirmation.** The engine cannot contact issuers; "bank_named" is always info severity.
5. **The 25 fixture documents are synthetic.** Real-world accuracy remains unknown until tested on real documents with explicit user permission.
6. **Currency detection defaults to universal patterns.** Documents with currencies not in the UNIVERSAL pack (e.g. KWD, MYR) will not have amounts detected.
7. **Country-specific bank registry not active in universal mode.** Bank names typed in a document are noted as info only; no SA-specific bank list is applied.

---

### Privacy and security findings

| Finding | Status |
|---|---|
| Document bytes never sent to any server | Confirmed |
| Document text never stored after processing | Confirmed |
| Names and account numbers never stored | Confirmed |
| Feedback storage contains no PII | Confirmed |
| localStorage feedback cleared on user request | Implemented |
| No third-party analytics on document content | Confirmed |

---

### Remaining engineering issues

1. **Country pack selector** — currently hardcoded to UNIVERSAL. A UI selector would let South African users opt into ZA-specific bank detection. Planned for the country-configurable intelligence milestone.
2. **AI content analysis** — blocked on separate founder approval, provider selection and consent flow.
3. **OCR for image documents** — not implemented; classified as Insufficient Information.
4. **Sample documents served from `/samples/documents/`** — requires the asset path to be served correctly in production. Works in dev and demo builds.
5. **Large PDF chunk size** — the `pdf-D2p2Nt5L.js` chunk is 457KB minified. Code-splitting is noted as a future optimisation.

---

### Mobile and desktop screenshots

Screenshots to be captured during Phase E visual validation by the founder using the Lovable preview at the branch URL below.

Validation checklist:
- [ ] 390px mobile: Document Check route loads, Document button in Check composer works
- [ ] 390px mobile: All six sample buttons load and produce a result
- [ ] 390px mobile: File picker opens and cancels cleanly
- [ ] 390px mobile: Feedback buttons appear on result
- [ ] Desktop: same checklist as above
- [ ] Desktop: Right sidebar visible alongside Document Check

---

### Regression testing

No regressions. The 17 message engine tests (engine.test.ts) and 35 document check tests (documentCheck.test.ts) all pass after every change.

---

### Controlled testing instructions

```bash
# Clone the branch
git clone https://github.com/mckevinayaba/redflaq.git
cd redflaq
git checkout feature/document-check

# Install and run
npm ci
npm run dev

# Open http://localhost:5173
# Navigate to Check → Document button, or go directly to /check/document
# Use the six sample buttons to verify each result
# Upload fixtures from src/prototype/forensics/fixtures/ to test all 25 cases
```

For the standalone demo build:
```bash
npm run build:demo
# Serves from dist-demo/
```

---

### Release readiness

**Not yet ready for production.** Requires:
1. Founder review of this report
2. Lovable QA on the Lovable preview (visual confirmation of mobile and desktop experience)
3. Founder approval to merge `feature/document-check` to main
4. Separate approval before production deployment to redflaq.com

**Ready for controlled consumer testing** (non-production, Lovable preview environment) once Lovable QA is confirmed.
