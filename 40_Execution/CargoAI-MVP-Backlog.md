---
type: backlog
status: active
created: 2026-04-20
updated: 2026-04-20
project: Cargo AI
related:
  - "[[CargoAIProjectImplementationSpecs]]"
  - "[[ADR-001 Architecture Decision]]"
  - "[[DB-Schema-v1]]"
  - "[[Sprint-01]]"
---

# CargoAI MVP Backlog

## 1. Backlog Rules

This backlog is the execution backlog for Cargo AI MVP.

Rules:

1. Only work that supports the locked MVP boundary belongs above the cut line.
2. Anything related to payment, escrow, US lane expansion, open supplier onboarding, or native mobile belongs below the MVP cut line unless a new ADR changes scope.
3. Each backlog item must map to a user outcome or an operational risk reduction.
4. Each item must end with explicit acceptance criteria before development begins.

## 2. Priority Legend

- `P0` = must ship before pilot launch
- `P1` = should ship before public pilot scaling
- `P2` = can ship after pilot or in Phase 2

## 3. MVP Cut Line

The MVP cut line ends after:

- supplier invite-only onboarding
- buyer discovery
- shipment request flow
- quote submission and selection
- order creation
- structured milestone tracking
- verified reviews
- complaint workflow
- admin controls
- basic notifications
- supplier scorecards v1

Anything beyond that is not needed for first pilot readiness.

## 4. Epic List

| Epic ID | Epic Name | Outcome |
|---|---|---|
| `E00` | Foundation | project can be built, tested, deployed, and reviewed safely |
| `E01` | Auth and RBAC | buyer, supplier, and admin access boundaries are secure |
| `E02` | Supplier Onboarding | curated suppliers can be invited, verified, and activated |
| `E03` | Buyer Discovery | buyers can find and evaluate suppliers |
| `E04` | Shipment Requests | buyers can submit structured quote requests |
| `E05` | Quote Lifecycle | suppliers can respond and buyers can compare/select quotes |
| `E06` | Orders and Tracking | selected quotes become trackable orders |
| `E07` | Reviews and Complaints | trust and remediation workflow exists |
| `E08` | Notifications | users receive timely state-change updates |
| `E09` | Admin and Ops | founder can govern supplier quality and resolve issues |
| `E10` | Analytics and Scorecards | supplier quality becomes measurable |
| `E11` | AI Assist | AI reduces ops friction without owning critical decisions |

## 5. Prioritized Backlog

| ID | Epic | Priority | Estimate | Item |
|---|---|---:|---:|---|
| `B-001` | E00 | P0 | M | Set up monorepo structure for `web`, `worker`, `packages/db`, `packages/domain`, `packages/ai-assist` |
| `B-002` | E00 | P0 | M | Set up local and staging environment configuration with secrets management conventions |
| `B-003` | E00 | P0 | M | Set up CI pipeline for lint, typecheck, unit test, migration validation |
| `B-004` | E00 | P0 | S | Add error monitoring and structured logging baseline |
| `B-005` | E00 | P0 | S | Create ADR and release-note templates in repo docs |
| `B-006` | E01 | P0 | M | Implement authentication and session management |
| `B-007` | E01 | P0 | M | Implement RBAC for buyer, supplier user, ops admin, super admin |
| `B-008` | E01 | P0 | S | Add auth guard test coverage for protected routes and APIs |
| `B-009` | E02 | P0 | M | Build supplier invitation flow with tokenized invites |
| `B-010` | E02 | P0 | M | Build supplier company creation and internal onboarding status model |
| `B-011` | E02 | P0 | M | Build supplier verification checklist and approval UI for admin |
| `B-012` | E02 | P0 | S | Build supplier membership roles: owner, manager, operator |
| `B-013` | E02 | P0 | M | Build service lane CRUD for CN->MN and KR->MN |
| `B-014` | E02 | P0 | M | Build pricing template CRUD and validity windows |
| `B-015` | E03 | P0 | M | Build public supplier listing page with lane and verification filters |
| `B-016` | E03 | P0 | M | Build supplier detail page with trust metrics and service lane display |
| `B-017` | E04 | P0 | L | Build buyer shipment request form with attachments and validation |
| `B-018` | E04 | P0 | M | Route shipment requests only to eligible active suppliers |
| `B-019` | E04 | P0 | S | Add buyer request history page |
| `B-020` | E05 | P0 | M | Build supplier quote submission flow |
| `B-021` | E05 | P0 | M | Build quote comparison table for buyers |
| `B-022` | E05 | P0 | S | Build quote selection flow and request closing logic |
| `B-023` | E05 | P0 | M | Convert selected quote into order and copy operational fields |
| `B-024` | E06 | P0 | M | Build order detail page for buyers |
| `B-025` | E06 | P0 | M | Build supplier milestone update UI with canonical statuses |
| `B-026` | E06 | P0 | M | Build order timeline rendering and event history |
| `B-027` | E06 | P1 | S | Flag stale orders based on missing updates |
| `B-028` | E07 | P0 | M | Build verified review eligibility and submission flow |
| `B-029` | E07 | P0 | M | Build review moderation queue |
| `B-030` | E07 | P0 | L | Build complaint case creation, reply, triage, and resolution flow |
| `B-031` | E07 | P0 | S | Add complaint severity and SLA fields |
| `B-032` | E08 | P0 | M | Build in-app notification model and read state |
| `B-033` | E08 | P0 | M | Build email notifications for request submitted, quote received, order updated, complaint updated |
| `B-034` | E08 | P1 | S | Add notification retry and failure tracking |
| `B-035` | E09 | P0 | M | Build admin dashboard for supplier status, request flow, and complaint queue |
| `B-036` | E09 | P0 | S | Build supplier suspend / reactivate actions with audit logging |
| `B-037` | E09 | P0 | S | Build review reject / publish moderation actions |
| `B-038` | E09 | P1 | S | Build operational search for request, quote, order, complaint by reference id |
| `B-039` | E10 | P0 | M | Build daily supplier scorecard snapshot job |
| `B-040` | E10 | P1 | S | Expose scorecard metrics on supplier public profile |
| `B-041` | E10 | P1 | M | Build admin analytics page for quote SLA, tracking compliance, complaint rate |
| `B-042` | E11 | P1 | M | Build AI complaint summarization pipeline with human review |
| `B-043` | E11 | P1 | M | Build AI complaint category and severity suggestion |
| `B-044` | E11 | P1 | S | Build internal AI support draft response helper |
| `B-045` | E00 | P0 | M | Create seed scripts for admin, test buyer, test supplier, service lane taxonomy |
| `B-046` | E00 | P0 | S | Add migration rollback notes and deployment checklist template |

## 6. Acceptance Criteria by Epic

## E00 Foundation

Done when:

- fresh environment boots locally
- migrations run cleanly
- CI fails on lint/type/test issues
- staging deployment is reachable

## E01 Auth and RBAC

Done when:

- buyer, supplier, and admin routes are correctly isolated
- unauthorized access attempts fail predictably
- role tests exist for high-risk mutations

## E02 Supplier Onboarding

Done when:

- supplier can only enter through invite
- admin can approve or reject supplier
- approved supplier can define at least one active service lane

## E03 Buyer Discovery

Done when:

- buyer can filter supplier list by origin lane and trust signals
- supplier detail page shows structured public profile fields

## E04 Shipment Requests

Done when:

- buyer can submit request with required data
- invalid requests are rejected with clear validation
- eligible suppliers are notified

## E05 Quote Lifecycle

Done when:

- supplier can submit one or more quotes within rules
- buyer can compare quotes side-by-side
- selected quote creates one order reliably

## E06 Orders and Tracking

Done when:

- suppliers can append valid milestones only
- buyers see a correct timeline
- stale tracking can be identified

## E07 Reviews and Complaints

Done when:

- only delivered orders can create verified reviews
- one order cannot create multiple reviews
- complaint case has full audit trail and assignee

## E08 Notifications

Done when:

- key status changes generate notifications
- failures are visible
- user can distinguish unread and read in-app notifications

## E09 Admin and Ops

Done when:

- admin can see supplier status, complaint queue, review moderation queue
- high-risk admin actions are audited

## E10 Analytics and Scorecards

Done when:

- daily scorecard batch runs
- public supplier metrics are derived from completed operational data

## E11 AI Assist

Done when:

- AI output is schema-validated
- AI output is reviewable by admin
- AI cannot mutate trust-sensitive state automatically

## 7. Delivery Slices

## Slice A: System Foundation

Includes:

- B-001 to B-008
- B-045 to B-046

## Slice B: Curated Supplier Network

Includes:

- B-009 to B-016

## Slice C: Buyer Request to Order

Includes:

- B-017 to B-026

## Slice D: Trust and Governance

Includes:

- B-028 to B-040

## Slice E: Operational Hardening

Includes:

- B-027, B-034, B-041 to B-044

## 8. Deferred Backlog

These items are intentionally below the MVP cut line:

- payment gateway integration
- escrow ledger and settlement
- supplier self-service open registration
- mobile apps
- US lane support
- customs automation and tax estimator
- predictive ETA ML model
- autonomous AI complaint resolution

## 9. Backlog Execution Notes

Execution discipline:

1. Pull only one medium or one large domain feature at a time.
2. Always implement schema and state machine before UI polish.
3. Use Codex for scaffolding and tests.
4. Use Claude Code to review architecture and edge cases before merge.
5. Never merge a feature with unclear admin visibility if it affects trust, supplier quality, complaints, or moderation.
