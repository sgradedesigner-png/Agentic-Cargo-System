# Cargo AI

Cargo AI is a trust-oriented cargo discovery and operations platform focused on:

- China -> Mongolia B2C cargo
- South Korea -> Mongolia B2C cargo

The codebase is scaffolded as a modular monolith with separate `web` and `worker` runtimes.

## Current State

This repository is in **Sprint 01 foundation mode**.

What already exists:

- repository structure
- environment template
- initial TypeScript workspace setup
- auth / RBAC baseline with signed cookie sessions
- initial SQL schema baseline
- SQL migration runner
- docs and CI template

What is not wired yet:

- production auth provider integration
- ORM layering above SQL migrations
- production deployment config
- end-to-end tests

## Repository Structure

```text
apps/
  web/
  worker/
packages/
  ai-assist/
  config/
  contracts/
  db/
  domain/
  ui/
docs/
  adr/
  api/
  qa/
```

## Recommended Next Steps

1. Run `npm.cmd install`
2. Run `npm.cmd run db:migrate`
3. Start the web app with `npm.cmd run dev:web`
4. Log in through `/login`
5. Implement supplier invite-only onboarding next

## Database Commands

- `npm.cmd run db:migrate`
- `npm.cmd run db:migrate:status`

The migration runner applies SQL files from `packages/db/schema` in lexical order and records them in `schema_migrations`.

## Key Documents

- `CargoAIProjectImplementationSpecs.md`
- `40_Execution/ADR-001 Architecture Decision.md`
- `40_Execution/CargoAI-MVP-Backlog.md`
- `40_Execution/DB-Schema-v1.md`
- `40_Execution/Sprint-01.md`
