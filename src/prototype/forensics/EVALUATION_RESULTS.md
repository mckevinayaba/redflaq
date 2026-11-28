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
