# RedFlaq Product Constitution

Version 1.1, 28 November 2026. **Status: pending final founder ratification.**
Owners: Nthabiseng Montsho (Co-founder and CEO), McKevin Ayaba (Co-founder and CPO)

Before You Trust, RedFlaq First.
Check anything. Understand the risks. Know your next step.

This is RedFlaq's permanent product specification. It holds strategic principles that should rarely change. Every engineering session, milestone and pull request is checked against it. Where code, README.md, roadmap.md, older documents or earlier instructions conflict with it, this file wins.

Information that changes often lives in linked, versioned documents (section 19). This document describes the full intended product. It does not claim that every capability exists today; the Capability Matrix records what is actually true.

---

## 1. Global identity

| Dimension | Decision |
|---|---|
| Brand identity | Global |
| Origin | Africa |
| First pilot and validation market | South Africa |
| Expansion | Africa and beyond |
| Category | AI-powered trust and decision assurance |
| Audience | Individuals, businesses and institutions |
| Consumer access | Free |
| Revenue | Business and institutional services |

- RedFlaq is a global AI-powered trust and decision assurance platform originating from Africa.
- South Africa is the first pilot and validation market, not the geographical identity of the consumer platform.
- Do not position RedFlaq as only South African or only African. A person in Kenya, Cameroon, Nigeria, India, the United Kingdom or the United States should not feel the app was built only for South Africans.
- Universal consumer messaging stays geographically neutral.
- Country-specific intelligence, regulatory disclosures, verification coverage, document formats, financial institutions and emergency support appear only where geographically relevant, and must be accurate for the country they describe.

## 2. Brand

- Primary slogan: **Before You Trust, RedFlaq First.**
- Supporting tagline: **Check anything. Understand the risks. Know your next step.**
- Primary consumer action: **RedFlaq it**
- Consumer positioning: **Your everyday AI trust companion.**

## 3. Mission

Help individuals and businesses investigate information before they make consequential decisions.

RedFlaq helps people understand whether information deserves their trust, what evidence exists, what remains uncertain and what to do next.

RedFlaq is not a scam checker, a criminal background checking service, a women's safety application or a social network. It is an everyday trust and decision assurance layer.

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
| Deal Guard | Protection throughout buying, selling, renting and hiring |
| Relationship Intelligence | Coercion, manipulation, controlling behaviour and safeguarding |
| Identity Intelligence | Consent-based identity and credential verification through approved providers only |
| RedFlaq Safe | GBV support, Safety Journal, Affidavit Builder, confidential documentation |
| Meet Safe | Meeting plans and check-ins for handovers, viewings and dates |
| RedFlaq Recover | Practical incident response and recovery guidance |
| Family Shield | Voluntary protection and trusted contact support |
| RedFlaq Signals | Reviewed global and local intelligence in an immersive vertical feed |
| Intelligent Search | Discovery of reviewed information and services (section 11) |
| RedFlaq Business | Institutional fraud prevention, case management, audit trails and APIs |
| Global intelligence infrastructure | Country-configurable knowledge, languages, documents, currencies, verification sources and safety resources |

## 5. Intelligence advantage

RedFlaq must not become a generic interface wrapped around a general language model. Its long-term differentiation comes progressively from:

- specialised fraud intelligence
- document forensic capabilities
- country-specific knowledge
- validated detection methods
- reviewed intelligence sources
- authorised institutional integrations
- persistent transaction protection
- evidence-supported recommendations
- safeguarding and recovery infrastructure
- measured improvements in decision support

Rules:

- Design for provider-independent AI. Language and vision models sit behind a RedFlaq adapter and can be replaced without rewriting product logic.
- RedFlaq owns and can move its orchestration, prompts, knowledge structures, detection logic, registries and evaluation infrastructure.

## 6. Continuously improved intelligence architecture

RedFlaq maintains these registries:

1. Fraud Pattern Registry
2. Document Type Registry
3. Forensic Detector Registry
4. Country Intelligence Registry
5. Trusted Source Registry
6. Authorised Verification Provider Registry
7. Emerging Threat Library
8. Synthetic and authorised Evaluation Dataset
9. Privacy-controlled Outcome Intelligence

Every entry records: source attribution, geographical scope, review status, reviewer, date, version and known limitations.

Rules:

- Registries start as versioned, human-readable files in the repository, with schema validation and tests. They move to a database or admin interface only when volume justifies it and the founders approve the migration.
- New patterns and detector changes are validated against the Evaluation Dataset before production activation.
- Every new pattern, detector change and Signal is approved by a named human reviewer before it goes live. The reviewer roles are set out in the Intelligence Registry documentation.
- Never automatically publish unverified AI-generated intelligence.
- Never automatically train on private user documents or conversations.

## 7. Universal input

Users progressively submit text, messages, links, screenshots, photographs, original PDF documents, other supported document formats, voice notes, transaction descriptions and personal safety concerns.

- The engine classifies the input and routes it to the right workflow (message, document, payment, deal, relationship, safety).
- Never present an unsupported input type as operational. Hide it or label it as unavailable.
- A personal safety concern routes to RedFlaq Safe resources first, even when AI is unavailable.

## 8. Evidence Card

### 8.1 Structure

Every Evidence Card shows, in this order:

1. What we noticed
2. What we independently verified (an empty section is allowed and must say so)
3. What remains unknown
4. What to do next
5. Available actions

### 8.2 Permanent assessment states

| State | Meaning |
|---|---|
| **Stop and verify** | Strong warning patterns. Do not pay, send, sign or meet until independently verified. |
| **Pause and check** | Some warning signals. Check specific points before continuing. |
| **No known warning patterns identified** | Nothing matched known patterns. This is not a safety confirmation. Always shown with "What remains unknown" and at least one next step. |
| **Insufficient information** | Not enough to assess. Ask for what is missing. |

- These four states apply consistently across the AI response schema, the local pattern engine, the interface, saved assessments and exported reports.
- Every card states which engine produced it: **Preliminary pattern assessment** (local rules) or **Completed AI analysis**. Never silently substitute local pattern matching for AI reasoning.
- Verified teal is reserved for specific independently verified facts and completed actions. It is never used for an overall assessment.

### 8.3 Prohibited

- fabricated or implied verification
- misleading safety guarantees
- numerical personal danger scores, including 0 to 100 risk scores about people
- PROCEED, PROCEED WITH CARE, GREEN, CLEAR or SAFE classifications

## 9. Document Intelligence and RedFlaq X-Ray

These are core strategic capabilities.

### 9.1 Document categories (progressive)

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

### 9.2 Required processing

- secure ingestion of the original file
- actual file type validation (content, not extension)
- cryptographic hashing of the original where appropriate
- metadata inspection of the original before any transformation
- isolated, resource-limited document processing
- OCR and field extraction
- PDF structural analysis (object tree, incremental updates, fonts, layers, edited text objects)
- financial and internal consistency checks
- digital signature validation where supported
- provenance inspection (C2PA and content credentials where present)
- specialist manipulation and AI-generation detectors, integrated only where validated, recorded with name and version
- evidence-supported region localisation (showing where on the document a finding sits) only where validated
- authorised independent verification where available
- configurable processing limits (size, pages, time, cost)
- document retention and deletion policies (section 10)

Ordinary screenshot analysis and forensic document processing are separate pipelines.

Investigate evidence of AI generation, Adobe Photoshop and Acrobat, Canva, PDF editors, online editors, mobile editing apps and unknown manipulation methods.

### 9.3 Hard rules

- Never promise universal detection accuracy. No single technology detects every fraudulent document, and the interface says so.
- Never classify a document as fraudulent solely because Adobe, Canva or another editing application was used. Software use is an observation, not a verdict.
- Never confirm that a payment has settled from a submitted document. Only the recipient's own bank or app confirms funds.
- Never treat address existence as proof of residency.
- Every finding records which method produced it. A model opinion is labelled as a model opinion.

## 10. Privacy, data governance and responsible AI

RedFlaq protects sensitive personal, financial, identity, medical, legal and safeguarding information.

Permanent requirements:

- data minimisation
- clear processing consent where required
- no permanent storage of ordinary checks by default
- appropriate access controls and encryption
- document retention limits
- accurate deletion controls that actually delete
- privacy-preserving audit trails
- no sale of personal information
- no use of sensitive safety or GBV information for advertising
- no unauthorised model training on private information
- assessment of every external provider's retention and data transfer practices before use
- redaction of unnecessary sensitive information
- human review and safeguards for consequential institutional decisions
- clear ways to challenge incorrect findings
- no covert monitoring or unauthorised tracking
- jurisdiction-appropriate privacy and regulatory compliance, starting with South Africa's Protection of Personal Information Act (POPIA)

Quick Exit must not be described as guaranteeing removal of browser, network or device records.

Any commercial use of threat intelligence, outcome data or sponsored protection requires lawful basis, consent where required, non-identifiable data, a POPIA review and founder approval.

Operational detail lives in the Privacy and Responsible AI Policy.

## 11. Search and Check

- **Search** discovers existing reviewed information: published Signals, credible warnings, document guidance, safety resources and available services.
- **Check** investigates information the user submits, through the AI Trust Engine.
- Private saved checks are searchable only by their authorised owner and never become publicly discoverable.
- Search is available on mobile and desktop. Legacy person searches are never the primary Search experience.

## 12. Safety mission

- GBV and GBVF prevention remain protected strategic priorities.
- Preserve the Safety Journal, Affidavit Builder, behavioural guidance and confidential support resources.
- Develop Relationship Intelligence, trusted contact services and recovery workflows progressively.
- Quick Exit is available on every screen.
- Do not simulate emergency response. A local timer is a reminder, not an alert service, until a real messaging service is configured and tested.
- No unauthorised surveillance, covert tracking, or checks that notify or expose the person being checked.

## 13. Legacy public record searches

- Retire public record person searches as the defining consumer experience.
- Preserve existing lawful infrastructure, historical reports, records and customer entitlements.
- Do not expand person-based background checking as a primary consumer capability.
- Any future institutional or commercial use requires legal and privacy review and founder approval.
- Never equate indexed public records with official criminal record clearance.
- Never equate the absence of a matching record with personal safety.
- Preserve the confidentiality of historical checks.

## 14. Consumer model and legacy pricing

Individuals: free. General AI checks, document intelligence, Signals, safety guidance and recovery assistance.

- No consumer paywall, mandatory subscriptions or per-check charges.
- Develop a controlled retirement plan for the R99 consumer model.
- Preserve historical transactions, receipts, reports and legitimate customer entitlements.
- Provide a solution for unused credits, subject to founder approval and applicable obligations.
- Remove legacy purchase prompts from the primary consumer experience.
- Keep suitable existing payment infrastructure for future commercial use.

## 15. Commercial architecture

Develop the architecture for:

- RedFlaq Business
- Document Intelligence APIs
- institutional licensing
- advanced forensic workspaces
- bulk analysis
- commercial verification
- enterprise case management
- sponsored consumer protection
- white-label infrastructure
- lawfully obtained, non-identifiable threat intelligence

Target segments: banks, fintechs, property agencies, insurers, recruitment agencies, universities, SMEs, marketplaces, telecoms, and institutions handling procurement or customer onboarding.

Rules:

- Configurable AI expenditure controls and abuse prevention (rate limits, per-user and global caps).
- A founder-set monthly AI spending cap is configured and enforced before any public launch.
- Do not promise unlimited third-party verification that has a direct cost.
- Do not activate business pricing or subscribe to paid services without founder approval.
- The first business pilot and its pricing are validated separately in the Commercial Validation Plan.

## 16. Approved user experience

- The original RedFlaq App Prototype ZIP and Lovable's implemented visual experience are the design authority.
- Preserve the approved logo, typography, colours, photography, responsive layouts, mobile footer navigation (Home, Signals, Check, Safe, You), top navigation with EN and Quick Exit, horizontal filters, desktop sidebar, contextual right rail and the immersive vertical Signals feed.
- Do not replace the approved homepage with an alternative design.
- Daily relevance comes from practical utility, timely intelligence and real problems, not artificial engagement. No likes, follower counts, streaks or attention-holding feeds.

## 17. Delivery stages

Each stage passes operational, security and quality tests before any of its capabilities are marketed as available. A stage is complete only when its exit criteria (in the Product Roadmap) are met.

**Stage 1: Core intelligence and document pilot**

- operational AI Trust Engine
- Message Intelligence
- Payment Intelligence
- proof of payment analysis
- proof of residence and address analysis, light version (metadata and consistency only)
- initial document metadata and consistency analysis
- Intelligent Search
- reviewed Signals
- existing Safe and recovery capabilities
- global consumer positioning
- initial country intelligence configuration (South Africa)
- free consumer model transition

**Stage 2: Advanced forensics and first commercial revenue**

- advanced RedFlaq X-Ray
- PDF structural forensics
- financial reconciliation
- specialist manipulation and AI-generation detectors
- persistent Deal Guard
- RedFlaq Business pilot
- case management and audit trails

**Stage 3: Verified trust and personal protection**

- consent-based identity and credential verification
- trusted contact messaging
- Family Shield
- advanced Relationship Intelligence
- persistent recovery workflows

**Stage 4: International expansion**

- additional country configurations
- multilingual intelligence
- institutional integrations
- APIs and commercial licensing

## 18. Success measures

RedFlaq maintains a product performance framework covering:

- completed checks
- meaningful repeat usage
- user comprehension
- recommended action completion
- detection accuracy by document category
- false positive rates
- false negative rates
- inconclusive assessment rates
- evidence localisation accuracy where supported
- AI processing reliability
- document processing success
- cost per assessment
- privacy and security incidents
- commercial pilot demand

Always distinguish measured results from targets and assumptions. Never claim detection performance that has not been validated.

## 19. Document governance

Permanent principles stay in this constitution. Operational information lives in linked, versioned documents:

| Document | Purpose |
|---|---|
| [Product Roadmap](docs/PRODUCT_ROADMAP.md) | Stage contents, exit criteria, milestones |
| [Capability Matrix](docs/CAPABILITY_MATRIX.md) | Honest status of every capability and known conflicts |
| [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md) | Engine, pipelines, adapters, country packs |
| [Privacy and Responsible AI Policy](docs/PRIVACY_AND_RESPONSIBLE_AI.md) | Retention, deletion, providers, challenges |
| [Commercial Validation Plan](docs/COMMERCIAL_VALIDATION_PLAN.md) | Pilot offers, pricing tests, cost controls |
| [Intelligence Registries](docs/INTELLIGENCE_REGISTRIES.md) | Registry schema, review roles, validation |

Rules:

- Every pull request references the constitution sections it advances and updates the Capability Matrix where applicable.
- Founder approval is required for strategic changes to this constitution. Routine factual updates to engineering status in linked documents do not need founder approval.
- Capability statuses must be honest: interface completion is not functional completion, and code integration is not operational deployment.

## 20. Engineering governance and continuity

- Claude Code is the principal engineering environment.
- GitHub (`mckevinayaba/redflaq`) is the authoritative source repository.
- Lovable is the independent QA, preview and controlled publishing environment.
- One application, one design system, one intelligence architecture.
- Use isolated development and test data, preserve existing records and protect sensitive information.
- Continue Milestones C and D on the approved engineering baseline. Do not restart development. Do not replace the approved Lovable visual implementation.
- Priority: a genuinely operational AI Trust Engine and the first working document analysis.

Requires separate founder approval, every time:

- production deployment
- database migrations
- external service expenditure or new paid providers
- major visual redesign
- activating pricing, badges, verification invitations or outbound messaging

## 21. Outstanding founder decisions

- The second country configuration will be selected after an evidence-based market assessment.
- Business pricing remains pending commercial validation.
- External verification providers remain subject to due diligence and separate approval.
- The monthly AI spending cap amount.
- Named reviewers for patterns, detectors and Signals.
- The unused R99 credit solution.
- Final ratification of Version 1.1.

No provider expenditure, production deployment, database migration or major visual redesign is authorised by this version.

## Change log

| Version | Date | Change | Status |
|---|---|---|---|
| 1.0 | 2026-11-28 | Consolidated founder decisions; baseline capability matrix at `62b5750` | Provisionally accepted |
| 1.1 | 2026-11-28 | Founder amendments 1 to 15: revised stages, intelligence advantage, registries, four assessment states, strengthened X-Ray, privacy and responsible AI, Search and Check, legacy searches, legacy pricing, commercial architecture, success measures, document governance. Added: stage exit criteria, file-based registries first, named reviewers, unknowns always shown with "No known warning patterns identified", AI spending cap, POPIA review for commercial data use. Operational content moved to linked documents. | Pending final founder ratification |
