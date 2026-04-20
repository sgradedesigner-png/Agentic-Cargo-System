---
type: adr
status: accepted
adr: 001
created: 2026-04-20
updated: 2026-04-20
project: Cargo AI
related:
  - "[[CargoAIProjectImplementationSpecs]]"
---

# ADR-001 Architecture Decision

## Title

Adopt a **managed marketplace, modular monolith, PostgreSQL-first** architecture for Cargo AI MVP.

## Status

Accepted

## Context

Cargo AI is being built by a solo founder with AI-assisted execution. The product’s immediate goal is not to automate all of logistics. The immediate goal is to solve the most painful trust and workflow problems in the Mongolia cargo market for:

- China -> Mongolia B2C cargo
- South Korea -> Mongolia B2C cargo

The founder has explicitly locked the following product decisions:

1. Payments and escrow stay outside the platform in MVP.
2. Launch scope is limited to China and South Korea inbound B2C cargo.
3. Supplier onboarding is invite-only for the first 6 months.

The main delivery constraints are:

- one operator/founder
- limited operational bandwidth
- high need for trust and data quality
- need to ship within a practical MVP window
- high downside if architecture is too complex too early

The main market constraints are:

- supplier quality is uneven
- buyer trust is low
- information currently lives in fragmented social channels
- tracking consistency is weak
- complaints are poorly structured

## Decision

Cargo AI MVP will use the following architecture and operating model.

### 1. Product model

Cargo AI will launch as a **managed trust platform**, not an open marketplace and not a fintech product.

Implications:

- curated suppliers only
- structured and moderated trust signals
- manual verification of suppliers
- no platform-side payment processing
- high admin visibility

### 2. System architecture

Cargo AI MVP will use a **modular monolith**.

Implications:

- one main application codebase
- clear domain modules
- one relational database
- web runtime and worker runtime separated by process, not by service ownership

### 3. Runtime topology

The MVP runtime will consist of:

- one `web` application
- one `worker` process for background jobs
- one managed `PostgreSQL` instance
- one object storage bucket for attachments and evidence
- one notification provider for email
- one error monitoring system

### 4. Database strategy

MVP will use **PostgreSQL as the single source of truth**.

Implications:

- no MongoDB in MVP
- no second operational database
- `JSONB` allowed only for bounded metadata and event payloads
- append-only event tables used for auditability and complaint/tracking history

### 5. Tracking strategy

Tracking in MVP will be **manual but structured**.

Implications:

- suppliers update canonical milestones inside the platform
- the system enforces milestone ordering and timestamps
- no deep carrier integration is required for launch

### 6. Trust strategy

Trust will be created through:

- verified supplier onboarding
- supplier scorecards
- verified reviews only after completed orders
- structured complaint workflow
- admin moderation

### 7. AI usage policy

AI in the product and in engineering is **assistive, not autonomous**.

Implications:

- AI may summarize, classify, draft, and suggest
- AI may not make irreversible trust, moderation, or dispute decisions on its own
- all sensitive outputs must be human-reviewed

### 8. Engineering workflow

The founder will use:

- OpenAI Codex for speed of implementation
- Claude Code for architecture review, debugging, and quality control

No major feature is considered done without:

- human review
- passing tests
- release gate validation

## Decision Drivers

This decision is driven by the following priorities:

1. Shipping reliability over architectural prestige
2. Low operational overhead
3. High auditability
4. Strong trust controls
5. Fast iteration with low system fragility
6. Clean path to Phase 2 expansion

## Alternatives Considered

## Alternative A: Microservices from day one

### Rejected because

- too much deployment and observability overhead
- harder local development for one operator
- too many failure points before product-market validation
- over-separates domains before volumes justify it

### Revisit trigger

- more than 3 independently scaling domains
- more than 10 engineers
- sustained workload justifying service extraction

## Alternative B: PostgreSQL + MongoDB hybrid from day one

### Rejected because

- unnecessary operational complexity for MVP
- split mental model for one developer
- premature scaling assumption
- most MVP data is transactional or relationship-driven

### Revisit trigger

- tracking/event volume becomes materially large
- analytics/event ingestion needs diverge from transaction workloads

## Alternative C: Payment and escrow in MVP

### Rejected because

- regulatory readiness is not yet complete
- payment workflows multiply operational liability
- dispute handling becomes materially more complex
- slows launch of core trust workflow

### Revisit trigger

- supplier quality stabilizes
- complaint workflow matures
- legal and compliance readiness is documented

## Alternative D: Open supplier onboarding from day one

### Rejected because

- destroys quality control
- creates noisy quote data
- makes trust system weak before it proves value
- overloads a solo operator

### Revisit trigger

- data quality governance is stable
- supplier scorecards are trusted
- onboarding moderation processes are repeatable

## Alternative E: Dedicated Python AI service from day one

### Rejected because

- AI scope in MVP is limited and assistive
- inter-service coordination adds complexity
- provider abstraction can initially live inside monolith

### Revisit trigger

- AI workloads grow meaningfully
- asynchronous AI pipelines become operationally heavy
- model governance and tracing need independent scaling

## Consequences

## Positive Consequences

- faster MVP shipping
- easier debugging
- simpler deployment
- stronger data consistency
- better founder control over trust-sensitive workflows
- easier AI-assisted coding because architecture remains legible

## Negative Consequences

- monolith can become messy if module boundaries are ignored
- some workflows remain manual in MVP
- supplier operations are not deeply automated at launch
- founder/admin workload remains non-trivial during pilot

## Mitigations

- maintain strict module boundaries
- require ADRs for major changes
- keep invite-only supplier scope tight
- build strong admin tooling early
- log and audit all trust-sensitive mutations

## Architecture Guardrails

The following are mandatory guardrails for implementation:

1. No new service boundary without explicit ADR.
2. No new database without explicit ADR.
3. No payment handling logic inside MVP order flow.
4. No unreviewed AI output may mutate supplier trust state.
5. No public supplier onboarding until governance metrics are stable.
6. All core workflow states must be represented as explicit enums and validated transitions.

## Review Triggers

This ADR must be revisited if any of the following becomes true:

- launch scope expands beyond China and Korea lanes
- supplier count exceeds 25 active suppliers
- monthly completed orders exceed 3,000
- payment/escrow is promoted into core MVP
- AI workflows become business-critical for runtime operations
- the founder adds a team and system ownership changes materially

## Final Note

This is the correct architecture because it maximizes the chance of shipping a trustworthy, stable, operator-manageable MVP under real solo-founder constraints. It intentionally sacrifices premature elegance in favor of controlled execution.
