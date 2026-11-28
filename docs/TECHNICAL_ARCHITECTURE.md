# Technical Architecture

Linked from REDFLAQ_PRODUCT_CONSTITUTION.md section 19. Describes the target architecture. Current status is in the Capability Matrix.

## Current stack

- Front end: React, Vite, TypeScript, Tailwind; prototype shell in `src/prototype`
- Back end: Supabase (Postgres, Auth, Storage, Edge Functions in `supabase/functions`)
- AI: `analyse-trust` Edge Function via Lovable AI gateway or Anthropic
- Payments (legacy and future commercial): Yoco, PayFast, Stripe functions

## Target structure

1. **Input router.** Classifies submissions (text, link, screenshot, photo, PDF, other document, voice, transaction description, safety concern) and selects a workflow. Unsupported types are rejected clearly. Safety concerns route to Safe first.
2. **Model adapter.** One internal interface for language and vision models. Providers are configuration. Prompts, schemas and orchestration live in RedFlaq code.
3. **Country pack loader.** Universal reasoning plus the active country pack (languages, currency, documents, institutions, address conventions, safety resources, regulations, providers, local patterns). Selected by user choice or coarse signals, never precise location.
4. **Registries.** Versioned files (for example `intelligence/patterns/*.json`) validated by schema and tests; see Intelligence Registries.
5. **Pipelines.**
   - Screenshot pipeline: ordinary image analysis for chats and listings.
   - Forensic document pipeline: original file kept unmodified; real file type check; hash; metadata before transformation; isolated, resource-limited processing; OCR; PDF structure; consistency checks; signatures; provenance; validated detectors; optional authorised verification.
6. **Evidence Card composer.** Produces the five-part card with one of the four permanent states and an engine label (Preliminary pattern assessment or Completed AI analysis). Same schema for UI, saved assessments and exports.
7. **Controls.** Rate limits, per-user and global AI spending caps, processing limits, audit logging without unnecessary personal data.

## Rules

- No parallel engines, homepages or check pages.
- Database migrations, production deployment and new paid providers need founder approval.
- Development uses isolated test data.
