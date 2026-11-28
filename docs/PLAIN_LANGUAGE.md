# RedFlaq plain-language guide

Every word in RedFlaq must be understood by someone who left school early, reads English as a second language, and has never used ChatGPT, Google Lens or a bank's scam checker. If a 12-year-old cannot follow it, rewrite it.

## The rules

1. **Short sentences.** One idea per sentence. Aim for 12 words or fewer.
2. **Everyday words.** "Check", not "verify". "Proven", not "verified". "Phone", not "device". "Payment slip", not "proof of payment document".
3. **Speak to the person.** "They want money before you get anything", not "Requests advance payment".
4. **Say why, every time.** Every warning has three parts: what we saw, why it matters (the clue), and what to do now.
5. **Tell it as a story.** Teaching content uses a short example story with a name, a situation, what went wrong, and one lesson. Always label it: "Example story. Not a real case." Never present an invented story as real.
6. **Explain the hard word once, in brackets.** "OTP (the code sent to your phone)", "PPRA, the board that registers property agents", "affidavit (sworn statement)".
7. **No blame, no judgement.** We describe signs in a message or file, never the character of a person.
8. **Buttons say what happens.** "Start a person check · R99", "Check it", "I already paid. Help me now". No "Submit", "Continue" or "Proceed".
9. **Honest about limits.** Say plainly what a check cannot do: "No record does not mean safe." "A document cannot prove money was paid."
10. **Keep the four result names** from the Constitution exactly: Stop and verify, Pause and check, No known warning patterns identified, Insufficient information. Put a plain line under each one.
11. **Label the engine.** Pattern and file checks say "Pattern check on this phone. Not an AI analysis." or "Preliminary file inspection on this device. Not an AI analysis." AI results say "AI analysis. It can be wrong."
12. **Country content lives in config.** South African sources, numbers and prices sit in `data.ts` (`PERSON_CHECK`) or `forensics/countryPacks.ts`, not in shared components.

## Word list

| Do not write | Write |
|---|---|
| Verify / verification | Check / proven |
| Device | Phone |
| Signals | Warnings |
| Evidence card | Your result |
| Trusted contact | The person who knows where you are |
| Meet Safe | Safety timer |
| Quick exit | Leave fast |
| Low-data mode | Save data |
| Discreet notifications | Keep it quiet |
| Metadata | Hidden details inside the file |
| SHA-256 fingerprint | File code |
| Payment Change Guard | Before you pay a new bank account |
| Callback | Phone the number you already had |
| Audit trail | The record |

## The three doors

The home page always leads with the three things RedFlaq checks, people first:

1. **Check a person**: the original RedFlaq public-record check (police wanted list, court cases, Government Gazette, world watch lists). R99. The person is never told.
2. **Check a message**: free, runs on the phone.
3. **Check a payment slip**: free, the file stays on the phone.
