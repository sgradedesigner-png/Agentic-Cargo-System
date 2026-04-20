---
type: implementation-spec
status: baseline-approved
project: Cargo AI
owner: Solo Founder
created: 2026-04-20
updated: 2026-04-20
---

# Cargo AI Project Implementation Specs

## 1. Executive Summary

This document defines the implementation baseline for building and shipping a **high-quality solo-built Cargo AI platform** for Mongolia, using:

- **OpenAI Codex** as a primary implementation accelerator for scaffolding, CRUD modules, tests, repetitive refactors, and fast iteration
- **Anthropic Claude Code** as a primary architecture, review, debugging, and design-validation assistant
- A **human-in-the-loop** operating model where no critical architectural, security, or release decision is delegated fully to AI

The target business is a **trust-oriented cargo discovery and operations platform** for:

- **China -> Mongolia B2C cargo**
- **South Korea -> Mongolia B2C cargo**

The product is not a payment platform in MVP. Instead, MVP focuses on:

- cargo discovery
- quote comparison
- manual-but-structured order tracking
- verified reviews
- complaint workflow
- supplier quality visibility

This is the correct MVP boundary because it attacks the market’s highest-friction pain point first:

- **trust failure**
- **information opacity**
- **inconsistent quote quality**
- **unclear delivery status**
- **poor complaint resolution**

without taking on early-stage regulatory and operational complexity from escrow and payments.

## 2. Final Product Decisions

### 2.1 Locked MVP Decisions

The following decisions are now treated as final baseline assumptions:

1. **Payments and escrow stay outside the platform in MVP**
   The platform will not process, hold, settle, or reconcile money in Phase 1.

2. **Launch focus is China -> Mongolia and South Korea -> Mongolia B2C cargo**
   The system will deeply solve workflows, data structures, and trust signals for these two lanes only.

3. **Supplier onboarding is invite-only for the first 6 months**
   The platform starts with **5-10 manually verified cargo companies**, and only expands to open onboarding after pricing quality, data consistency, and operational discipline stabilize.

### 2.2 Strategic Implication of These Decisions

These decisions imply:

- MVP should prioritize **structured marketplace operations**, not fintech
- quote workflows can be **semi-manual**, because supplier count is low and curated
- tracking should start with **supplier-entered milestone updates**, not deep carrier API integrations
- trust should come from **verification, scorecards, review integrity, and complaint resolution**
- internal admin and ops tooling are first-class product surfaces, not an afterthought

## 3. Product Vision and Success Definition

## 3.1 Product Vision

Cargo AI becomes the **most trusted cargo selection and tracking layer** for Mongolian buyers ordering from China and South Korea.

The product is not trying to replace cargo companies in MVP.
It is trying to:

- make cargo companies comparable
- make fulfillment status understandable
- make supplier quality measurable
- make complaints actionable
- make buyer decisions less dependent on Facebook comments and word-of-mouth guessing

## 3.2 Success Definition for MVP

MVP is successful if, within the pilot cohort:

- buyers can request quotes and compare them in a normalized way
- suppliers can respond consistently and update shipment milestones with discipline
- users can see which suppliers are reliable
- verified reviews are credible and hard to manipulate
- complaints are tracked, assigned, and resolved with clear accountability
- the founder can operate the system alone with strong AI assistance and low operational chaos

## 3.3 MVP Outcome Targets

Initial 90-180 day targets after launch:

- `5-10` active invite-only suppliers
- `150-300` buyer accounts
- `50-100` quote requests per month by month 3
- quote response SLA under `4 business hours` for curated suppliers
- tracking update compliance above `85%`
- verified review submission rate above `35%` on completed orders
- complaint first-response SLA under `24 hours`
- complaint resolution within `3 business days` for standard cases

## 4. Product Scope

## 4.1 In Scope for MVP

### Buyer-side

- account creation and login
- shipment request creation
- quote comparison
- supplier discovery and filtering
- supplier detail pages
- quote selection
- order timeline view
- in-app and email notifications
- verified review submission
- complaint creation and status tracking

### Supplier-side

- invite-only onboarding
- supplier profile management
- service lane configuration
- quote submission against requests
- order acceptance
- structured milestone updates
- complaint response workflow
- supplier dashboard with basic performance metrics

### Internal ops/admin

- supplier verification and approval
- service lane and pricing template governance
- complaint triage and assignment
- review moderation
- supplier suspension / reactivation
- basic analytics dashboard
- audit trail visibility

### Trust and data quality

- verified supplier badges
- verified review policy
- quote normalization
- SLA measurement
- supplier scorecards
- complaint category and severity classification

## 4.2 Explicitly Out of Scope for MVP

- platform-native payments
- escrow
- wallets
- automated settlement
- refunds handled inside platform
- open self-service supplier signup
- US-origin shipping lanes
- native mobile apps
- deep customs automation
- full courier API integrations
- autonomous AI dispute resolution
- ML-heavy recommendation engine

## 4.3 Scope Deferred to Phase 2

- escrow and payment integration
- open supplier onboarding
- advanced supplier ranking and predictive ETA
- richer analytics and premium supplier reporting
- US lane expansion
- buyer-side customs cost estimation assistant
- chat automation upgrades and multilingual AI copilots

## 5. Core Personas

## 5.1 Buyer Persona

Typical profile:

- Mongolian consumer ordering goods from China or South Korea
- price sensitive but not at the cost of fraud risk
- wants clear ETA expectations
- relies today on fragmented social proof
- has low trust in unverified cargo pages and inconsistent reviews

Primary needs:

- compare suppliers fast
- see realistic timing
- reduce surprise fees and miscommunication
- know whom to trust
- get support when delivery fails or stalls

## 5.2 Supplier Persona

Typical profile:

- established cargo operator with China or Korea lane experience
- relies on messaging apps, spreadsheets, manual operations, and informal reputation
- wants more qualified leads and better visibility
- does not want heavy integration burden in MVP

Primary needs:

- receive structured quote requests
- respond quickly without learning a complex ERP
- show reliability and differentiate from weaker competitors
- handle complaints without public reputation damage

## 5.3 Internal Ops/Admin Persona

Typical profile:

- founder-led operator in MVP
- manually verifies suppliers
- monitors quality
- handles disputes and moderation
- uses the system as both an operator console and a trust-governance engine

Primary needs:

- see risk quickly
- identify unreliable suppliers
- intervene in complaints
- maintain consistent taxonomy, statuses, and data quality

## 6. Business Architecture

## 6.1 Business Model by Phase

### MVP

- buyers use the platform for free
- curated suppliers may be onboarded free during pilot, or under a lightweight partner agreement
- revenue is not the main optimization target in the first release
- the real asset built in MVP is **trusted workflow data + supplier quality data + demand signal**

### Phase 2

- supplier subscription for visibility and workflow tooling
- optional lead fee or transaction-linked service fee
- escrow/payment fee once regulatory and operational readiness is achieved

## 6.2 Operating Model

MVP should run as a **managed marketplace**, not a fully open marketplace.

That means:

- suppliers are selected manually
- supplier quality is governed centrally
- quote formats are standardized
- tracking updates follow required milestone taxonomy
- complaint handling includes founder oversight
- analytics are used to decide who stays active on the platform

This is strategically correct because open onboarding too early would:

- destroy data consistency
- weaken buyer trust
- make ranking noisy
- overwhelm a solo operator

## 6.3 Supplier Governance Model

Each supplier must pass:

- business identity check
- primary contact verification
- lane capability confirmation
- pricing template alignment
- SLA commitment acceptance
- complaint handling agreement
- tracking update discipline agreement

Supplier statuses:

- `invited`
- `documents_pending`
- `under_review`
- `approved`
- `active`
- `suspended`
- `terminated`

Suspension triggers include:

- repeated quote non-response
- repeated ETA misrepresentation
- missing tracking updates
- high complaint rate
- abusive buyer communication
- evidence-backed fraud or deception

## 6.4 Trust Model

Trust is the product’s central moat.

MVP trust system consists of:

- verified supplier badge
- verified review only after completed order
- structured timeline history per order
- complaint case log with evidence
- supplier scorecards
- review moderation and anomaly detection
- public-facing transparency fields

Public supplier profile should expose:

- supported lanes
- average quote response time
- average delivery window reported from completed orders
- delivery update compliance
- rating summary
- complaint resolution rate
- verification status

## 6.5 Core KPI Tree

### Demand KPIs

- buyer signup conversion
- quote request creation rate
- quote request completion rate
- quote selection rate

### Supply KPIs

- supplier response SLA
- supplier active lane coverage
- quote accept/decline rate
- tracking update compliance

### Trust KPIs

- verified review rate
- complaint rate per completed order
- complaint resolution speed
- supplier suspension rate
- buyer repeat request rate

### Product KPIs

- request-to-quote turnaround
- request-to-order conversion
- order completion rate
- support workload per 100 orders

## 7. MVP Functional Capabilities

## 7.1 Cargo Discovery

Capabilities:

- browse suppliers by origin country
- filter by lane, category support, estimated ETA band, rating band, verification status
- compare suppliers on standardized fields
- view supplier profile and recent performance

MVP implementation rule:

- use **standardized supplier profile cards**
- do not build advanced algorithmic personalization in Phase 1
- ranking should stay mostly deterministic and explainable

## 7.2 Quote Request and Comparison

Capabilities:

- buyer creates shipment request
- relevant suppliers are notified
- suppliers submit quotes manually using a standard form
- buyer compares quotes side-by-side
- buyer selects a supplier

MVP implementation rule:

- quote generation remains **human-submitted by supplier**
- pricing engine is not fully automated
- standardization is more important than optimization

Standard quote fields:

- origin country
- item category
- estimated weight
- estimated volume or dimensions
- service mode
- price
- expected delivery range in days
- includes customs handling yes/no
- pickup or warehouse conditions
- validity window
- special conditions

## 7.3 Order Tracking

Capabilities:

- selected quote becomes an order
- supplier updates milestones manually
- buyer sees timeline in one place
- admin sees stale or overdue orders

MVP implementation rule:

- no dependency on external carrier integrations
- all tracking milestones are structured and supplier-entered
- the platform validates milestone order and timestamps

Canonical milestones:

- `order_confirmed`
- `item_received_at_origin_warehouse`
- `packed_or_consolidated`
- `departed_origin`
- `at_border_or_customs`
- `cleared_customs`
- `arrived_ub_hub`
- `out_for_delivery`
- `delivered`
- `delivery_exception`

## 7.4 Verified Reviews

Capabilities:

- review invitation only after delivered order
- one verified review per buyer per order
- moderation workflow before publication if needed
- rating sub-dimensions, not only overall stars

Recommended rating dimensions:

- delivery speed
- communication quality
- update accuracy
- package condition
- overall satisfaction

## 7.5 Complaint Workflow

Capabilities:

- buyer opens a case from an order
- complaint categorized and prioritized
- supplier responds inside the case
- admin can intervene and resolve
- full case history retained

Complaint categories:

- delay
- no update
- damaged package
- missing item
- pricing discrepancy
- communication problem
- delivery issue
- suspicious behavior

## 7.6 Admin and Ops Console

Capabilities:

- supplier onboarding dashboard
- request and order monitoring
- quote SLA monitoring
- complaint assignment and closure
- review moderation
- supplier scorecard view
- suspension / warning tools

## 8. Non-Functional Requirements

## 8.1 Reliability

- target uptime: `99.5%` in pilot
- no silent failure on notification jobs
- all state changes must be auditable

## 8.2 Performance

- p95 page load under `2.5s` on core buyer flows
- p95 read API under `400ms`
- p95 write API under `800ms`
- quote comparison page should remain usable with `20-30` quotes

## 8.3 Security

- role-based access control
- least-privilege admin access
- encrypted secrets management
- secure attachment handling
- audit logs for moderation and supplier status changes
- no storage of sensitive payment credentials

## 8.4 Data Integrity

- foreign key enforcement
- status transitions validated in code and database
- one verified review per order constraint
- complaint and order histories append-only where appropriate

## 8.5 Maintainability

- domain-first module structure
- explicit ADRs for major design choices
- no “smart” hidden workflow logic in random pages
- strong test coverage around core domain services

## 9. Recommended Technical Architecture

## 9.1 Architecture Decision

**Final MVP architecture: Modular monolith with background jobs and clear domain boundaries.**

This is the correct choice for a solo founder because it:

- keeps deployment and debugging manageable
- reduces integration complexity
- preserves a path to later service extraction
- works well with AI-assisted development
- supports strong code ownership and testing discipline

### Explicitly rejected for MVP

- microservices
- Kubernetes-first deployment
- event-bus-heavy architecture
- separate Python AI microservice from day one

These add failure modes before product-market proof.

## 9.2 High-Level System Topology

```mermaid
flowchart LR
    Buyer[Buyer Web App] --> Web[Next.js Web + API Layer]
    Supplier[Supplier Portal] --> Web
    Admin[Admin/Ops Console] --> Web
    Web --> DB[(PostgreSQL)]
    Web --> Storage[(Object Storage)]
    Web --> Jobs[Background Job Worker]
    Jobs --> DB
    Web --> Email[Email / Notification Provider]
    Web --> AI[AI Gateway Module]
    AI --> LLM1[Primary LLM Provider]
    AI --> LLM2[Fallback / Eval Provider]
```

## 9.3 Recommended Stack

### Application

- `Next.js` with App Router
- `TypeScript`
- `Tailwind CSS`
- component library kept minimal and consistent

### Backend within monolith

- route handlers / server actions for simple flows
- explicit domain service layer for business logic
- background job worker process separated logically from web runtime

### Data

- `PostgreSQL` as the single source of truth for MVP
- `JSONB` only for flexible metadata and event payloads
- `pg-boss` or equivalent Postgres-backed job queue
- S3-compatible object storage for attachments and proofs

### Validation and contracts

- `Zod` for request and domain validation
- generated typed contracts for internal consistency

### ORM / access layer

- use a single ORM or query layer consistently
- recommended: `Prisma` for fast solo iteration and readable migrations
- use raw SQL only for specialized reporting or advanced search

### Observability

- `Sentry` for exceptions
- structured logs
- uptime checks
- admin-visible failed job dashboard

## 9.4 Module Boundaries

Recommended modules:

- `auth`
- `users`
- `suppliers`
- `supplier-onboarding`
- `service-lanes`
- `shipment-requests`
- `quotes`
- `orders`
- `tracking`
- `reviews`
- `complaints`
- `notifications`
- `analytics`
- `admin`
- `ai-assist`
- `audit`

Rule:

- modules may depend on shared primitives
- modules may not reach through each other’s internals
- all cross-module changes go through explicit services or repositories

## 9.5 Deployment Recommendation

For MVP, prioritize operational simplicity over infrastructure purity.

Recommended deployment baseline:

- `web app` deployment
- `worker` deployment
- managed `PostgreSQL`
- managed `object storage`
- monitoring and error tracking

Preferred region:

- **Tokyo primary region**

Reason:

- stable low latency for Mongolia relative to many alternatives
- good cloud ecosystem maturity

## 10. Database Architecture

## 10.1 Data Design Principles

- relational first
- append event history where business traceability matters
- avoid duplicating truth across tables
- use denormalized read models only where needed for performance
- keep supplier ranking explainable and queryable

## 10.2 Core Domain Entities

Primary entities:

- user
- buyer_profile
- supplier_company
- supplier_user_membership
- supplier_invitation
- supplier_verification
- service_lane
- pricing_template
- shipment_request
- request_attachment
- quote
- order
- tracking_event
- conversation_thread
- message
- review
- complaint_case
- complaint_event
- notification
- supplier_scorecard_snapshot
- audit_log

## 10.3 Canonical Schema

### `users`

Purpose:

- identity and role anchor

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | internal user id |
| `auth_provider_id` | text unique | external auth binding |
| `email` | text unique | login / contact |
| `phone` | text nullable | optional for notifications |
| `role` | enum | `buyer`, `supplier_user`, `ops_admin`, `super_admin` |
| `status` | enum | `active`, `suspended`, `invited` |
| `created_at` | timestamptz | |
| `updated_at` | timestamptz | |

Indexes:

- unique on `email`
- index on `role`

### `buyer_profiles`

Purpose:

- buyer-specific preferences and delivery metadata

Key columns:

| Column | Type | Notes |
|---|---|---|
| `user_id` | uuid pk/fk | one-to-one with users |
| `display_name` | text | |
| `default_city` | text | usually Ulaanbaatar initially |
| `preferred_contact_channel` | enum | `email`, `phone`, `in_app` |
| `notes` | text nullable | |

### `supplier_companies`

Purpose:

- cargo company master record

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `legal_name` | text | |
| `public_name` | text | shown to buyers |
| `registration_number` | text | optional but strongly recommended |
| `verification_status` | enum | `pending`, `approved`, `rejected`, `suspended` |
| `onboarding_status` | enum | `invited`, `documents_pending`, `under_review`, `active`, `suspended` |
| `country_base` | text | usually Mongolia |
| `description` | text | |
| `support_email` | text | |
| `support_phone` | text | |
| `verified_badge` | boolean | |
| `launched_at` | timestamptz nullable | supplier publish date |

Indexes:

- index on `verification_status`
- index on `onboarding_status`

### `supplier_user_memberships`

Purpose:

- supplier team membership

Key columns:

| Column | Type | Notes |
|---|---|---|
| `supplier_company_id` | uuid fk | |
| `user_id` | uuid fk | |
| `membership_role` | enum | `owner`, `manager`, `operator` |
| `status` | enum | `active`, `revoked` |

Constraint:

- unique `(supplier_company_id, user_id)`

### `supplier_invitations`

Purpose:

- invite-only onboarding control

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `supplier_company_id` | uuid fk nullable | set once company record exists |
| `email` | text | invite target |
| `token_hash` | text | secure invite token |
| `status` | enum | `sent`, `accepted`, `expired`, `revoked` |
| `expires_at` | timestamptz | |

### `supplier_verifications`

Purpose:

- evidence of manual checks

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `supplier_company_id` | uuid fk | |
| `check_type` | enum | `identity`, `business_doc`, `lane_capability`, `pricing_review`, `sla_commitment` |
| `status` | enum | `pending`, `passed`, `failed` |
| `reviewed_by` | uuid fk users | admin who checked |
| `notes` | text | |
| `evidence_url` | text nullable | attachment reference |
| `reviewed_at` | timestamptz nullable | |

### `service_lanes`

Purpose:

- supplier capability definition per lane

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `supplier_company_id` | uuid fk | |
| `origin_country` | enum | `CN`, `KR` |
| `destination_country` | enum | `MN` only in MVP |
| `transport_mode` | enum | `air`, `surface`, `mixed` |
| `service_type` | enum | `standard`, `express`, `bulk` |
| `eta_min_days` | integer | |
| `eta_max_days` | integer | |
| `is_active` | boolean | |
| `supports_home_delivery` | boolean | |
| `supports_warehouse_pickup` | boolean | |
| `notes` | text nullable | |

Constraint:

- unique logical combination per supplier/lane/service type

### `pricing_templates`

Purpose:

- supplier-side baseline rate templates

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `service_lane_id` | uuid fk | |
| `currency` | enum | likely `MNT`, optionally `USD` |
| `price_basis` | enum | `per_kg`, `flat`, `tiered`, `custom` |
| `base_price` | numeric nullable | |
| `min_charge` | numeric nullable | |
| `pricing_notes` | text | |
| `valid_from` | date | |
| `valid_to` | date nullable | |

### `shipment_requests`

Purpose:

- buyer-originated quote requests

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `buyer_user_id` | uuid fk | |
| `origin_country` | enum | `CN`, `KR` |
| `destination_city` | text | MVP default mostly Ulaanbaatar but keep flexible |
| `item_category` | enum | category taxonomy |
| `item_description` | text | |
| `estimated_weight_kg` | numeric | |
| `length_cm` | numeric nullable | |
| `width_cm` | numeric nullable | |
| `height_cm` | numeric nullable | |
| `declared_value_amount` | numeric nullable | |
| `declared_value_currency` | text nullable | |
| `source_url` | text nullable | |
| `special_handling_notes` | text nullable | |
| `status` | enum | see state machine below |
| `selected_quote_id` | uuid nullable | |
| `expires_at` | timestamptz nullable | |
| `created_at` | timestamptz | |

Indexes:

- index on `(origin_country, status)`
- index on `buyer_user_id`

### `request_attachments`

Purpose:

- photos, screenshots, invoice proofs attached to requests

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `shipment_request_id` | uuid fk | |
| `storage_key` | text | object storage reference |
| `mime_type` | text | |
| `file_size_bytes` | bigint | |
| `uploaded_by` | uuid fk | |

### `quotes`

Purpose:

- supplier responses to buyer requests

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `shipment_request_id` | uuid fk | |
| `supplier_company_id` | uuid fk | |
| `service_lane_id` | uuid fk nullable | |
| `quoted_price_amount` | numeric | |
| `currency` | text | |
| `eta_min_days` | integer | |
| `eta_max_days` | integer | |
| `includes_customs_support` | boolean | |
| `quote_notes` | text nullable | |
| `status` | enum | `draft`, `submitted`, `accepted`, `declined`, `expired` |
| `valid_until` | timestamptz | |
| `submitted_at` | timestamptz nullable | |

Constraints:

- unique active quote per supplier per request, if required by business rule

Indexes:

- index on `(shipment_request_id, status)`
- index on `supplier_company_id`

### `orders`

Purpose:

- operational record after buyer selects a quote

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `shipment_request_id` | uuid fk | |
| `quote_id` | uuid fk unique | selected quote |
| `buyer_user_id` | uuid fk | |
| `supplier_company_id` | uuid fk | |
| `order_number` | text unique | public-facing reference |
| `status` | enum | see state machine below |
| `external_payment_mode` | enum nullable | `cash`, `bank_transfer`, `other`, `unknown` |
| `external_payment_status` | enum | `not_started`, `buyer_marked_paid`, `supplier_acknowledged`, `unknown` |
| `delivery_address_text` | text | |
| `promised_eta_min_days` | integer | copy from quote |
| `promised_eta_max_days` | integer | copy from quote |
| `confirmed_at` | timestamptz nullable | |
| `delivered_at` | timestamptz nullable | |

Indexes:

- index on `(supplier_company_id, status)`
- index on `(buyer_user_id, status)`

### `tracking_events`

Purpose:

- structured order milestone history

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `order_id` | uuid fk | |
| `event_type` | enum | canonical milestone taxonomy |
| `event_time` | timestamptz | actual occurrence |
| `reported_time` | timestamptz | when platform received it |
| `location_label` | text nullable | |
| `details` | jsonb | freeform structured payload |
| `source_type` | enum | `supplier_manual`, `admin_manual`, `system_generated` |
| `source_user_id` | uuid nullable | who submitted |

Indexes:

- index on `(order_id, event_time)`
- index on `(event_type, reported_time)`

### `conversation_threads`

Purpose:

- unified support / order / complaint discussion threads

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `thread_type` | enum | `request`, `order_support`, `complaint` |
| `shipment_request_id` | uuid nullable | |
| `order_id` | uuid nullable | |
| `complaint_case_id` | uuid nullable | |
| `status` | enum | `open`, `closed` |

### `messages`

Purpose:

- communication record

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `thread_id` | uuid fk | |
| `sender_user_id` | uuid fk | |
| `message_type` | enum | `text`, `system`, `attachment` |
| `body` | text | |
| `created_at` | timestamptz | |

### `reviews`

Purpose:

- verified post-delivery feedback

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `order_id` | uuid fk unique | one review per order |
| `buyer_user_id` | uuid fk | |
| `supplier_company_id` | uuid fk | |
| `overall_rating` | smallint | 1-5 |
| `speed_rating` | smallint nullable | |
| `communication_rating` | smallint nullable | |
| `accuracy_rating` | smallint nullable | |
| `condition_rating` | smallint nullable | |
| `review_text` | text | |
| `moderation_status` | enum | `pending`, `published`, `rejected` |
| `is_verified` | boolean | always true if system-generated eligibility |
| `submitted_at` | timestamptz | |

Constraints:

- unique review per order

### `complaint_cases`

Purpose:

- formal issue management

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `order_id` | uuid fk | |
| `buyer_user_id` | uuid fk | |
| `supplier_company_id` | uuid fk | |
| `category` | enum | complaint taxonomy |
| `severity` | enum | `low`, `medium`, `high`, `critical` |
| `status` | enum | see state machine below |
| `title` | text | |
| `description` | text | |
| `assigned_admin_user_id` | uuid nullable | |
| `ai_summary` | text nullable | |
| `ai_priority_score` | numeric nullable | |
| `opened_at` | timestamptz | |
| `resolved_at` | timestamptz nullable | |

Indexes:

- index on `(supplier_company_id, status)`
- index on `(assigned_admin_user_id, status)`

### `complaint_events`

Purpose:

- append-only history for the complaint case

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `complaint_case_id` | uuid fk | |
| `event_type` | enum | `opened`, `triaged`, `supplier_replied`, `buyer_replied`, `admin_note`, `resolved`, `escalated` |
| `actor_user_id` | uuid nullable | |
| `payload` | jsonb | |
| `created_at` | timestamptz | |

### `notifications`

Purpose:

- user-facing notification queue and history

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `user_id` | uuid fk | |
| `channel` | enum | `in_app`, `email` |
| `type` | enum | business event |
| `payload` | jsonb | |
| `status` | enum | `queued`, `sent`, `failed`, `read` |
| `scheduled_at` | timestamptz nullable | |
| `sent_at` | timestamptz nullable | |

### `supplier_scorecard_snapshots`

Purpose:

- periodic cached metrics used for profile display and admin review

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `supplier_company_id` | uuid fk | |
| `snapshot_date` | date | |
| `quote_response_sla_hours` | numeric nullable | |
| `tracking_compliance_pct` | numeric nullable | |
| `complaint_rate_pct` | numeric nullable | |
| `average_rating` | numeric nullable | |
| `completed_orders_count` | integer | |

Constraint:

- unique `(supplier_company_id, snapshot_date)`

### `audit_logs`

Purpose:

- immutable operational accountability

Key columns:

| Column | Type | Notes |
|---|---|---|
| `id` | uuid pk | |
| `actor_user_id` | uuid nullable | |
| `entity_type` | text | |
| `entity_id` | uuid | |
| `action` | text | |
| `before_value` | jsonb nullable | |
| `after_value` | jsonb nullable | |
| `created_at` | timestamptz | |

## 10.4 State Machines

### Shipment Request

`draft -> submitted -> collecting_quotes -> quoted -> selected -> converted_to_order`

Terminal branches:

- `cancelled`
- `expired`

### Quote

`draft -> submitted -> accepted`

Terminal branches:

- `declined`
- `expired`

### Order

`pending_supplier_confirmation -> confirmed -> item_received_at_origin_warehouse -> packed_or_consolidated -> departed_origin -> at_border_or_customs -> cleared_customs -> arrived_ub_hub -> out_for_delivery -> delivered`

Exception branches:

- `cancelled`
- `delivery_exception`
- `disputed`

### Complaint Case

`open -> triaged -> awaiting_supplier_response -> awaiting_buyer_response -> resolved`

Alternative branches:

- `escalated`
- `rejected`

### Supplier Onboarding

`invited -> documents_pending -> under_review -> approved -> active`

Alternative branches:

- `rejected`
- `suspended`

## 11. Supplier Ranking and Trust Scoring

MVP ranking must be transparent and deterministic.

Use a weighted rule-based score, not ML.

Suggested factors:

- lane match
- verification status
- recent quote response SLA
- average rating
- completed order count
- tracking compliance
- complaint rate
- admin suspension flags

Do not use black-box ranking in Phase 1.

## 12. AI Runtime Architecture for the Product

## 12.1 AI Features Allowed in MVP

AI in MVP must be **assistive**, not autonomous.

Allowed:

- complaint summarization
- complaint category suggestion
- complaint severity suggestion
- supplier reply draft suggestion
- buyer help assistant for FAQs and workflow explanation
- internal data normalization helpers

Not allowed:

- autonomous dispute closure
- automatic refund decisioning
- auto-publishing reviews without moderation rules
- AI-generated supplier ranking with no explainability

## 12.2 AI Technical Design

Implement a single internal `ai-assist` module with:

- provider abstraction
- prompt templates under version control
- structured output schemas
- confidence flags
- evaluation logging

Pattern:

1. app gathers structured input
2. app builds bounded prompt
3. AI returns schema-validated output
4. human or deterministic rule checks output
5. result is stored only if accepted

## 12.3 Human-in-the-Loop Guardrails

Required human review for:

- complaint resolutions
- supplier suspension decisions
- moderation rejections
- any generated message sent on behalf of the platform in sensitive cases

## 13. AI-Assisted Engineering Operating Model

## 13.1 Principle

Use AI to compress execution time, not to replace engineering discipline.

That means:

- Codex accelerates implementation
- Claude Code strengthens reasoning and review
- you remain final owner of scope, domain correctness, and production release

## 13.2 Role Split Between Codex and Claude Code

### OpenAI Codex should be used for:

- scaffolding modules
- implementing CRUD flows
- generating typed DTOs and validation
- writing repetitive tests
- refactoring boilerplate
- migration drafting
- UI assembly for dashboards and forms

### Claude Code should be used for:

- architecture review
- domain boundary checks
- root-cause analysis of bugs
- security review
- difficult refactors
- edge-case design review
- release readiness review

## 13.3 Solo Delivery Workflow

For each significant feature, follow this exact sequence:

1. Write a one-page feature brief in Obsidian
2. Write acceptance criteria
3. Write a short ADR if the feature changes architecture
4. Ask Codex to scaffold the module and tests
5. Review generated code yourself
6. Ask Claude Code to critique architecture, edge cases, and failure modes
7. Revise implementation
8. Run tests and manual scenario checks
9. Deploy to staging
10. Execute UAT checklist
11. Release only after checklist passes

## 13.4 Feature Delivery Template

Each feature should produce:

- problem statement
- user story
- acceptance criteria
- affected modules
- database changes
- API changes
- test plan
- rollback note

## 13.5 Branching and Release Discipline

Recommended git strategy:

- `main` for production-ready code only
- short-lived feature branches
- one feature or one bounded concern per branch

Mandatory before merge:

- automated tests green
- migration reviewed
- no unresolved TODOs in critical paths
- release note added

## 13.6 AI Prompting Discipline

When using Codex or Claude Code, always provide:

- business goal
- exact scope
- files/modules expected to change
- acceptance criteria
- non-goals
- required tests

Never ask AI vaguely to “build the whole feature”.
Always bound it.

## 14. Recommended Repository Structure

```text
repo/
  apps/
    web/
    worker/
  packages/
    ui/
    db/
    domain/
    contracts/
    ai-assist/
    config/
  docs/
    adr/
    api/
    qa/
```

Notes:

- `web` contains buyer, supplier, and admin surfaces
- `worker` handles notifications, scorecards, and async AI tasks
- domain logic lives in reusable packages, not inside page components

## 15. API Boundary

## 15.1 Public / App APIs

Core endpoints:

- `POST /api/shipment-requests`
- `GET /api/shipment-requests/:id`
- `POST /api/shipment-requests/:id/quotes`
- `GET /api/shipment-requests/:id/quotes`
- `POST /api/quotes/:id/select`
- `GET /api/orders/:id`
- `POST /api/orders/:id/tracking-events`
- `POST /api/orders/:id/reviews`
- `POST /api/orders/:id/complaints`
- `POST /api/complaints/:id/messages`
- `POST /api/admin/suppliers/:id/approve`
- `POST /api/admin/suppliers/:id/suspend`

## 15.2 Internal Events

Recommended internal event names:

- `shipment_request.submitted`
- `quote.submitted`
- `quote.selected`
- `order.created`
- `tracking_event.recorded`
- `order.delivered`
- `review.submitted`
- `complaint.opened`
- `complaint.updated`
- `supplier.scorecard.refreshed`

Events should be used for:

- notifications
- analytics
- scorecard updates
- AI summarization jobs

## 16. Security and Compliance Baseline

## 16.1 MVP Security Controls

- role-based authorization on every mutation
- supplier can access only its own requests, quotes, orders, and complaints
- buyers can access only their own orders and complaints
- admin actions must be audited
- attachments validated by file type and size
- signed URLs for private file access
- secret rotation process documented

## 16.2 PII Handling

Store only what is necessary:

- name
- email
- phone
- delivery address
- communication history related to order fulfillment

Do not store:

- card numbers
- bank credentials
- national identity documents unless absolutely required for supplier verification and handled in restricted admin storage

## 16.3 Backup and Recovery

- daily backups minimum
- point-in-time recovery on Postgres
- attachment storage lifecycle policy
- written recovery runbook

## 17. QA and Release Management

## 17.1 Testing Pyramid

### Unit tests

Must cover:

- quote selection rules
- state machine transitions
- review verification rules
- complaint SLA logic
- ranking score calculation

### Integration tests

Must cover:

- request -> quote -> order flow
- tracking event creation
- review publication path
- complaint opening and assignment

### End-to-end tests

Must cover:

- buyer submits request and selects quote
- supplier submits quote and updates milestones
- buyer leaves verified review
- buyer opens complaint
- admin resolves complaint

## 17.2 Release Gates

A release cannot go live if:

- any P1 bug is open
- order state machine has known corruption paths
- role-based access bugs remain
- verified review integrity is broken
- complaint assignment path is unstable

## 17.3 Definition of Done Per Feature

A feature is done only if:

- acceptance criteria are met
- migration is applied and reversible
- logs and error handling exist
- tests are added
- admin visibility exists where needed
- user-facing copy is reviewed

## 18. Step-by-Step Implementation Roadmap

## 18.1 Phase 0: Foundation and Clarity

Duration:

- Week 1-2

Deliverables:

- final PRD baseline
- ADRs for architecture, database, auth, and AI boundaries
- repository setup
- CI pipeline
- staging environment
- initial design system

Tasks:

1. Define taxonomy:
   countries, shipment categories, complaint categories, milestone types, roles
2. Finalize schema draft
3. Set up monorepo and environments
4. Set up auth and base RBAC
5. Create admin seed data model

Exit criteria:

- project boots locally and in staging
- auth works
- migrations pipeline works
- one dummy admin can log in

## 18.2 Phase 1: Supplier Onboarding and Admin Control

Duration:

- Week 3-4

Deliverables:

- invite-only onboarding flow
- supplier profile management
- service lanes
- pricing templates
- admin approval workflow

Tasks:

1. Build supplier invitation flow
2. Build supplier verification checklist UI
3. Build service lane CRUD
4. Build pricing template CRUD
5. Build supplier public profile baseline

Exit criteria:

- 1 supplier can be invited, approved, activated
- admin can suspend supplier
- supplier profile can be published and hidden

## 18.3 Phase 2: Buyer Discovery and Shipment Requests

Duration:

- Week 5-6

Deliverables:

- buyer signup
- supplier listing and filters
- shipment request creation flow
- request attachments

Tasks:

1. Build supplier discovery page
2. Build supplier detail page
3. Build shipment request form
4. Attachments upload flow
5. Supplier request notification trigger

Exit criteria:

- buyer can submit a request
- eligible suppliers can see it
- request data is valid and auditable

## 18.4 Phase 3: Quote Flow and Selection

Duration:

- Week 7-8

Deliverables:

- supplier quote submission
- buyer quote comparison
- quote selection
- order creation

Tasks:

1. Build supplier quote form
2. Build buyer comparison table
3. Create quote status management
4. Convert selected quote to order
5. Add notification triggers

Exit criteria:

- one buyer request can receive multiple quotes
- buyer can select one quote
- order is created reliably

## 18.5 Phase 4: Tracking and Notifications

Duration:

- Week 9-10

Deliverables:

- order timeline
- structured milestone updates
- stale order detection
- in-app and email notifications

Tasks:

1. Implement canonical tracking events
2. Build supplier timeline update UI
3. Build buyer order detail page
4. Add stale tracking alert jobs
5. Add admin visibility for overdue orders

Exit criteria:

- order timeline is accurate and append-only
- stale orders are detectable
- notifications fire for milestone updates

## 18.6 Phase 5: Reviews, Complaints, Trust Layer

Duration:

- Week 11-12

Deliverables:

- verified review flow
- complaint case management
- admin moderation
- supplier scorecards v1

Tasks:

1. Trigger review eligibility after delivery
2. Build review submission and moderation
3. Build complaint create/respond/resolve flow
4. Build scorecard batch job
5. Expose scorecard metrics to supplier profiles

Exit criteria:

- delivered order can create exactly one verified review
- complaint case is fully traceable
- supplier scorecards are generated daily

## 18.7 Phase 6: AI Assist and Operational Hardening

Duration:

- Week 13-14

Deliverables:

- AI complaint summarization
- AI complaint triage suggestion
- AI support copilot for internal ops
- observability improvements

Tasks:

1. Build `ai-assist` abstraction
2. Implement structured complaint summarizer
3. Add severity suggestion and admin review UI
4. Log prompts, outputs, confidence, and acceptance
5. Add error dashboards and retries

Exit criteria:

- AI outputs are schema-valid
- AI never closes cases automatically
- admins can accept or ignore AI suggestions

## 18.8 Phase 7: Pilot Readiness and Launch

Duration:

- Week 15-16

Deliverables:

- pilot UAT
- supplier training pack
- ops runbook
- launch checklist

Tasks:

1. onboard 5-10 suppliers
2. run test requests end-to-end
3. validate quote response discipline
4. validate tracking update compliance
5. validate complaint handling SLA
6. freeze non-critical scope

Exit criteria:

- pilot suppliers trained
- top 10 critical flows tested
- support runbook ready
- launch/no-launch decision made with evidence

## 19. Go-Live Checklist

- 5-10 curated suppliers onboarded and active
- lane data for China and Korea complete
- quote response SLA measured and acceptable
- order timeline flow tested end-to-end
- verified review gating works
- complaint resolution workflow tested
- admin suspension flow tested
- backup and restore tested
- production monitoring active
- incident response checklist written

## 20. Major Risks and Mitigations

## 20.1 Risk: Scope Creep

Mitigation:

- lock MVP boundary
- no payment features
- no US lane
- no open supplier onboarding
- no mobile app

## 20.2 Risk: Supplier Data Inconsistency

Mitigation:

- invite-only onboarding
- pricing templates
- mandatory milestone taxonomy
- admin scorecards

## 20.3 Risk: Weak Trust Signal Quality

Mitigation:

- verified reviews only
- moderation queue
- complaint evidence retention
- supplier performance snapshots

## 20.4 Risk: Solo Founder Overload

Mitigation:

- managed marketplace model
- strong admin tooling
- AI-assisted engineering workflow
- Postgres-only MVP
- no microservices

## 20.5 Risk: AI Hallucination in Product and Engineering

Mitigation:

- structured outputs only
- schema validation
- human review for sensitive actions
- architectural review before release

## 21. Phase 2 Preview

Phase 2 starts only after the following are true:

- supplier quality is stable
- tracking data is reliable
- complaint operations are manageable
- buyer trust metrics are improving
- product usage justifies deeper monetization

Phase 2 candidate scope:

- escrow/payment
- subscription and monetization
- open onboarding
- richer analytics
- predictive ETA
- US lane

## 22. Final Recommendation

The correct way to ship this product as a solo founder is:

- keep MVP narrow
- build a **managed trust platform**, not a broad logistics super-app
- use a **modular monolith**
- use **PostgreSQL as the single MVP data backbone**
- start with **manual-but-structured supplier workflows**
- use **Codex for speed**
- use **Claude Code for quality and review**
- introduce AI inside the product only where it improves ops and trust without owning irreversible decisions

This architecture is not the most ambitious on paper.
It is the most likely to ship cleanly, learn quickly, and survive contact with real users.

