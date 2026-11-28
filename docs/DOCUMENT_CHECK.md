# Document Check (MVP)

Route: `/check/document`. It is also reachable from the **Document** button in the Check composer.

## What it does

A user chooses a document to check. Supported documents are a proof of payment, a proof of address, a payslip or a statement, as a PDF or an image. The file is inspected **on the device** and is never uploaded. The result is an Evidence Card that follows the constitution and uses the four permanent states.

The checks below live in `src/prototype/forensics/`:

| Check | Module | Example signal |
|---|---|---|
| Real file type vs file name | `fileBytes.ts` | Photo renamed to `.pdf` (strong) |
| SHA-256 fingerprint | `fileBytes.ts` | Recorded for the evidence trail |
| PDF history | `fileBytes.ts`, `inspect.ts` | Incremental saves, ModDate after CreationDate, changed /ID |
| Producing software | `editors.ts` | Canva, Photoshop, iLovePDF or Word (medium, never a stop on its own) |
| Image metadata | `imageMeta.ts` | EXIF Software, C2PA or IPTC markers for AI-generated images |
| Text: dates, amounts, wording | `textChecks.ts` | Future-dated payment, "scheduled", two different amounts, stale proof of address |
| User comparison | `inspect.ts` | An amount or name the user expected is missing |

Country-specific data lives in `countryPacks.ts` (constitution section 7). This covers banks, currency, the three-month rule for proof of residence, and next steps.

## State rules

- **Stop and verify**: any strong signal, or two or more medium signals.
- **Pause and check**: one medium signal.
- **Insufficient information**: the file is unreadable, encrypted, image-only or has no text layer.
- **No known warning patterns identified**: none of the above apply. The card still always shows the unknowns and the step "confirm in your own banking app".

Every card carries this engine label: "Preliminary file inspection on this device. Not an AI analysis."

## Evaluation

`python3 scripts/generate-doc-fixtures.py` builds 25 synthetic documents with known answers. `npm test` runs the engine over all of them and writes `src/prototype/forensics/EVALUATION_RESULTS.md`.

These known limits are included in the test set on purpose:
- A forgery rebuilt from scratch with clean metadata is **not** caught (`pop_forgery_clean.pdf`).
- A genuine file that someone innocently re-saved in Acrobat **is** flagged Pause (`pop_genuine_annotated.pdf`).
- Text inside photos and screenshots is not read yet. That needs the AI engine, with the user's consent.
- All test documents are synthetic. Real-world accuracy stays unknown until the engine is tested on real documents used with permission.
