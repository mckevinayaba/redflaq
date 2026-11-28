# Intelligence Registries

Linked from REDFLAQ_PRODUCT_CONSTITUTION.md sections 5 and 6.

## Registries

Fraud Pattern, Document Type, Forensic Detector, Country Intelligence, Trusted Source, Authorised Verification Provider, Emerging Threat Library, Evaluation Dataset (synthetic and authorised only), Outcome Intelligence (privacy-controlled, aggregated, non-identifiable).

## Storage

Start as versioned JSON or YAML files in the repository (for example `intelligence/<registry>/<id>.json`), validated by schema and tests in CI. Move to a database or admin interface only when volume justifies it and the founders approve the migration.

## Required fields for every entry

| Field | Meaning |
|---|---|
| id, version | Stable identifier and version number |
| title, description | Plain-language summary |
| source | Attribution and link where available |
| scope | Global or country codes |
| status | draft, in review, approved, retired |
| reviewer | Named human approver |
| reviewed_at | Date of approval |
| limitations | Known weaknesses and false positive risks |
| evaluation | Test set results, if any |

## Review roles (to be named by founders)

| Role | Approves |
|---|---|
| Intelligence reviewer | Fraud patterns, emerging threats, Signals |
| Forensics reviewer | Detector changes and document type rules |
| Safeguarding reviewer | Relationship and safety content |
| Privacy reviewer | Outcome Intelligence and any new data use |

## Rules

- Nothing reaches production without status "approved" and a named reviewer.
- Pattern and detector changes run against the Evaluation Dataset first; results are recorded in the entry.
- Never publish unverified AI-generated intelligence automatically.
- Never train on private user documents or conversations.
