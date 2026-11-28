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
| por_stale.pdf | Proof of residence | tampered | Pause and check | stale_residence |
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
**Top commit:** `6a2ae2c`

---

### Original reported baseline

- 52 passing automated tests
- 25 synthetic document fixtures
- 13 of 14 fake documents detected
- 1 of 7 genuine documents incorrectly flagged
- 4 of 4 unreadable documents correctly classified as Insufficient Information

### Independently reproduced baseline

**Result: Confirmed exactly.** `npm ci && npm test` → 52/52 pass. Every row in the table matches.

---

### Phase B: Constitution compliance

| Requirement | Status | Notes |
|---|---|---|
| Editor name alone never produces Stop | ✓ Pass | Design/pdf_editor tools add `medium` severity. Stop requires `strong` or two `medium`. Canva alone = Pause. |
| Document never represented as proof money transferred | ✓ Pass | "What was verified" explicitly states nothing about payment was confirmed. Disclaimer added. |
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
| Reason | Forgery rebuilt from scratch using iText with identical producer/creator strings as genuine FNB documents, consistent timestamp, plausible data. No structural edit traces. |
| Classification | **Inherent limitation.** Detecting a clean rebuild requires AI content analysis against genuine document templates — out of scope for this phase, requires separate founder approval. |
| Proposed correction | None technically justified. "Still unknown" section correctly states: "A forgery made from scratch can pass every check here." |

#### False positive: `pop_genuine_annotated.pdf`

| Item | Detail |
|---|---|
| Expected | No known warning patterns identified |
| Actual | Pause and check |
| Reason | Genuine bank statement re-saved in Adobe Acrobat Pro 2 hours after creation. Engine correctly identifies incremental update + later modification date as medium signal. |
| Classification | **Inherent limitation.** Cannot distinguish innocent annotation from fraudulent amount change. Finding text already explains: "That can be innocent (for example adding a note or a signature)." |
| Proposed correction | None technically justified. Lowering severity would suppress a genuinely useful signal. |

**Both failures are inherent limitations of on-device file inspection, pre-documented in the spec and fixture manifest.**

---

### Changes made

#### Bugs fixed (post-baseline)

**`inspect.ts` — hardcoded "bank document" text removed**
- `edited_with_tool`: "A genuine bank document" → "Genuine documents from banks, payroll systems and institutions"
- `ai_tool`: "Banks and municipalities" → "Banks, payroll systems and institutions"
- Design/pdf_editor tool: same neutral broadening
- Office tool (non-issuer kind): now explicitly names invoices alongside letters, leases and affidavits

**`textChecks.ts` — invoice classification tie-breaker**
- When the filename contains "invoice", a +2 bonus is added to the invoice score
- Prevents billing addresses in invoice body text from causing misclassification as proof_of_residence
- Triggered by real user test: `Invoice_Victor_Fon_1.pdf` was incorrectly labelled "Proof of Residence or Address"

#### Phase F — Private consumer feedback
- Three-button on-device feedback on every result: Yes / No, it was genuine / No, it was fake
- Stored in `localStorage` (`rf2-doc-feedback`): timestamp, state, kind, sha256 prefix only
- No document content, no text, no names, no amounts, no addresses stored
- Capped at 100 entries; clear-all option available; graceful fallback when storage unavailable
- Never transmitted to any server

#### Phase G — Global architecture
- Engine default switched from `ZA` country pack to `UNIVERSAL`
- UNIVERSAL recognises USD, EUR, GBP, KES, NGN, ZAR and R; uses neutral step language
- ZA pack preserved in `countryPacks.ts` for future country-selector UI

---

### Updated test results after all changes

**52/52 tests pass. Build succeeds. No regressions.**

---

### Known limitations

1. Text inside images and screenshots cannot be read (AI engine needed; out of scope)
2. A clean forgery matching a genuine bank template is undetectable by file inspection alone
3. Genuine documents re-saved in PDF readers may receive a Pause result
4. No bank or municipality confirmation (engine cannot contact issuers)
5. All 25 fixtures are synthetic; real-world accuracy remains unknown
6. Currency detection covers common currencies only; exotic currencies not detected
7. SA-specific bank name registry not active in universal mode

---

### Privacy and security findings

| Finding | Status |
|---|---|
| Document bytes never sent to any server | Confirmed |
| Document text never stored after processing | Confirmed |
| Names and account numbers never stored | Confirmed |
| Feedback storage contains no PII | Confirmed |
| localStorage feedback cleared on user request | Implemented |

---

### Remaining engineering issues

1. Country pack selector — hardcoded to UNIVERSAL; ZA opt-in planned for country-configurable milestone
2. AI content analysis — blocked on separate founder approval, provider selection and consent flow
3. OCR for image documents — not implemented; classified as Insufficient Information
4. Sample documents require correct `/samples/documents/` asset path in production

---

### Controlled testing instructions

```bash
git clone https://github.com/mckevinayaba/redflaq.git
cd redflaq
git checkout feature/document-check
npm ci && npm run dev
# Open http://localhost:5173 → Check → Document button
```

---

### Release readiness

**Not ready for production.** Requires founder review, Lovable QA, merge approval and separate production deployment approval.  
**Ready for controlled Lovable preview testing** once Lovable QA confirms the checklist passes.
