---
type: sprint-plan
status: ready
sprint: 01
created: 2026-04-20
updated: 2026-04-20
project: Cargo AI
related:
  - "[[CargoAIProjectImplementationSpecs]]"
  - "[[ADR-001 Architecture Decision]]"
  - "[[CargoAI-MVP-Backlog]]"
  - "[[DB-Schema-v1]]"
---

# Sprint 01

## 1. Sprint Goal

Establish the **execution foundation** for Cargo AI so that all later domain features can be built safely and quickly.

By the end of Sprint 01:

- the repo structure exists
- auth and RBAC foundations exist
- the initial schema baseline exists
- staging exists
- CI exists
- one admin can log in and reach an internal shell

## 2. Sprint Length

- 10 working days
- recommended cadence: Monday to Friday over 2 weeks

## 3. Sprint Objective

Do not chase user-facing complexity in Sprint 01.
The objective is to reduce future delivery risk.

This sprint is about:

- structure
- standards
- environments
- security baseline
- schema baseline
- developer velocity

## 4. In Scope

Primary backlog items for this sprint:

- `B-001`
- `B-002`
- `B-003`
- `B-004`
- `B-005`
- `B-006`
- `B-007`
- `B-008`
- `B-045`
- `B-046`

Stretch if ahead:

- initial skeletons for `supplier_companies`
- initial admin shell page

## 5. Explicitly Out of Scope

Do not start:

- buyer shipment request flow
- quote flow
- supplier public listing
- tracking UI
- complaints UI
- AI assist runtime

## 6. Deliverables

Sprint deliverables:

1. monorepo or project structure committed
2. local development script and environment template
3. CI pipeline with lint, typecheck, tests
4. database migration baseline
5. auth and RBAC guard foundation
6. admin seed user and protected admin route
7. staging deployment baseline
8. release checklist template in docs

## 7. Day-by-Day Plan

## Day 1: Repository and Standards

Targets:

- finalize folder structure
- set TypeScript, lint, formatter, path aliases
- add package manager lock discipline

Tasks:

- create app/package structure
- add root scripts
- add `.env.example`
- add README for local boot

AI workflow:

- ask Codex to scaffold repo structure and baseline configs
- ask Claude Code to review the structure for future maintainability

Exit:

- project installs cleanly
- scripts are coherent

## Day 2: Environment and Runtime Baseline

Targets:

- local and staging environment separation
- config package or central config module

Tasks:

- define required env variables
- add config validation
- add fail-fast startup on missing required env

AI workflow:

- Codex drafts config validation and bootstrap
- Claude Code checks secret handling and environment boundary risks

Exit:

- local app fails clearly on invalid config

## Day 3: Auth Skeleton

Targets:

- authentication flow and session strategy decided and bootstrapped

Tasks:

- select auth provider pattern
- implement login/logout/session primitives
- create role model in DB and code

AI workflow:

- Codex builds auth scaffolding and route guards
- Claude Code reviews session model and RBAC edge cases

Exit:

- admin login path is reachable

## Day 4: RBAC and Protected Routes

Targets:

- protected boundaries for buyer, supplier, admin

Tasks:

- middleware or guard layer
- role-based route protection
- high-risk mutation guard helpers

AI workflow:

- Codex writes route guards and tests
- Claude Code reviews privilege escalation risks

Exit:

- unauthorized access tests pass

## Day 5: DB Schema Baseline and Migrations

Targets:

- implement first migration set from `DB-Schema-v1`

Tasks:

- users
- buyer_profiles
- supplier_companies
- supplier memberships
- seed admin user

AI workflow:

- Codex drafts migration files and ORM schema
- Claude Code reviews constraints, naming, and migration ordering

Exit:

- migration runs from zero on clean database

## Day 6: Admin Shell

Targets:

- simple admin-only shell route exists

Tasks:

- admin layout
- placeholder nav
- auth-protected dashboard shell
- audit log stub service

AI workflow:

- Codex scaffolds pages/components
- Claude Code reviews domain boundary separation between UI and service logic

Exit:

- admin can log in and see protected shell page

## Day 7: CI, Tests, and Quality Gates

Targets:

- merge and release safety baseline

Tasks:

- configure CI
- run lint/typecheck/test on PR branch
- add test coverage for auth and RBAC critical paths

AI workflow:

- Codex writes initial tests and CI config
- Claude Code reviews whether test gates are actually meaningful

Exit:

- broken tests block merge

## Day 8: Staging Deployment

Targets:

- deployable staging baseline

Tasks:

- configure staging environment
- provision managed database
- connect app to staging DB
- smoke test deployment

AI workflow:

- Codex drafts deployment config and smoke test route
- Claude Code reviews deployment simplicity and rollback concerns

Exit:

- staging app is reachable

## Day 9: Hardening and Documentation

Targets:

- convert sprint output into reusable team-quality artifacts

Tasks:

- add ADR template
- add release checklist template
- document local setup
- document migration workflow

AI workflow:

- Codex drafts templates and docs
- Claude Code tightens wording, risk language, and missing controls

Exit:

- another engineer could theoretically boot the project from docs alone

## Day 10: Validation and Closeout

Targets:

- sprint acceptance review

Tasks:

- run full local setup from scratch
- run full CI
- verify auth and admin shell in staging
- log issues for Sprint 02
- mark done / not done honestly

AI workflow:

- Codex helps generate smoke-test checklist
- Claude Code performs release-readiness critique

Exit:

- sprint outcome is either accepted or explicitly rolled forward with known gaps

## 8. Definition of Done for Sprint 01

Sprint 01 is done only if:

- repository structure is stable
- auth path exists
- RBAC exists
- migrations run cleanly
- CI is green
- staging is live
- admin seed user works
- docs are enough to continue Sprint 02 without re-discovery work

## 9. Key Risks in This Sprint

## Risk A: Spending too much time on framework bikeshedding

Mitigation:

- lock stack early
- avoid comparing endless alternatives after Day 1

## Risk B: Overbuilding infrastructure

Mitigation:

- no Kubernetes
- no second database
- no microservices
- no observability overkill

## Risk C: Weak auth foundation causing rework later

Mitigation:

- test admin and supplier boundaries early
- use role-aware domain helpers from Day 4

## Risk D: Schema churn before domain clarity

Mitigation:

- only build baseline tables needed for auth, admin, supplier shell
- deeper commerce tables come next sprint

## 10. Artifacts Produced by the Sprint

Expected artifact list:

- repo structure
- environment template
- CI config
- migration files
- auth module
- RBAC guards
- admin shell
- setup docs
- release template

## 11. AI Operating Notes for the Sprint

Use this sprint to establish your AI discipline.

For every task:

1. Ask Codex for implementation draft
2. Review code yourself
3. Ask Claude Code for critique
4. Fix issues
5. Run tests

Do not skip the review pass just because the code compiles.

## 12. Sprint Review Questions

At the end of Sprint 01, answer these questions:

1. Can the system be booted from scratch in under 30 minutes?
2. Are roles enforced consistently across route and service layers?
3. Can migrations be trusted for next sprint?
4. Is staging stable enough to become the integration environment?
5. Did any AI-generated code slip in without proper review?

## 13. Handoff Into Sprint 02

If Sprint 01 passes, Sprint 02 should begin with:

- supplier invite-only onboarding
- supplier company domain CRUD
- verification checklist UI
- service lane CRUD
- pricing template CRUD

That means Sprint 01 must leave behind a clean auth, schema, and admin foundation.
