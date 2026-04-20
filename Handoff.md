# Cargo AI Handoff

Last updated: 2026-04-20  
Workspace: `D:\Javascript\Obsidian\nyamgavaa`

## Purpose

This file is the handoff note for the next Codex session. The current session stopped after completing the invite-only supplier onboarding slice for the Cargo AI MVP foundation.

## Product Decisions Locked In

- MVP excludes platform-native payment and escrow.
- MVP focuses on `cargo discovery + quote comparison + order tracking + verified reviews + complaint workflow`.
- Initial market focus is `China -> Mongolia` and `Korea -> Mongolia` B2C cargo flows.
- Supplier onboarding is `invite-only` for the first 6 months.
- Launch quality target is a curated set of `5-10 manually verified suppliers`.

## Current Repo Status

- This vault was turned into a working monorepo scaffold.
- `git init -b main` was already run.
- There is no baseline commit yet.
- `npm.cmd install` has already been run successfully.
- `npm.cmd run ci` passes as of this handoff.
- Most files are still untracked because no commit has been created.

## Current Monorepo Shape

- `apps/web`: Next.js app for admin and future buyer/supplier surfaces
- `apps/worker`: placeholder worker process
- `packages/contracts`: shared auth and permission contracts
- `packages/domain`: role-permission mapping and shared domain helpers
- `packages/db`: SQL schema files and db package placeholder
- `packages/config`, `packages/ui`, `packages/ai-assist`: placeholders/foundation
- `scripts/db-migrate.mjs`: SQL migration runner
- `scripts/db-migrate-status.mjs`: applied vs pending migration status

## Important Documents Already Created

- [CargoAIProjectImplementationSpecs.md](D:/Javascript/Obsidian/nyamgavaa/CargoAIProjectImplementationSpecs.md)
- [40_Execution/ADR-001 Architecture Decision.md](D:/Javascript/Obsidian/nyamgavaa/40_Execution/ADR-001%20Architecture%20Decision.md)
- [40_Execution/CargoAI-MVP-Backlog.md](D:/Javascript/Obsidian/nyamgavaa/40_Execution/CargoAI-MVP-Backlog.md)
- [40_Execution/DB-Schema-v1.md](D:/Javascript/Obsidian/nyamgavaa/40_Execution/DB-Schema-v1.md)
- [40_Execution/Sprint-01.md](D:/Javascript/Obsidian/nyamgavaa/40_Execution/Sprint-01.md)

## What Is Already Implemented

### 1. Auth Baseline

- Signed cookie session auth is implemented.
- Dev bootstrap login is available from `/login`.
- Admin routes are protected.
- DB-backed user lookup exists, with dev fallback users when enabled.

Key files:

- [apps/web/src/server/auth/cookie-session.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/server/auth/cookie-session.ts)
- [apps/web/src/server/auth/session.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/server/auth/session.ts)
- [apps/web/src/server/auth/user-repository.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/server/auth/user-repository.ts)
- [apps/web/src/server/rbac/authorize.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/server/rbac/authorize.ts)
- [apps/web/src/app/login/page.tsx](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/login/page.tsx)
- [apps/web/src/app/api/auth/login/route.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/auth/login/route.ts)
- [apps/web/src/app/api/auth/logout/route.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/auth/logout/route.ts)

Development accounts currently shown on login page:

- `admin@cargoai.local` -> `super_admin`
- `ops@cargoai.local` -> `ops_admin`
- `supplier@cargoai.local` -> `supplier_user`
- `buyer@cargoai.local` -> `buyer`

### 2. Database Migration Wiring

- SQL-first migration runner is working.
- Migrations are applied in lexical order from `packages/db/schema`.
- Applied migrations are tracked in `schema_migrations`.

Key files:

- [scripts/db-migrate.mjs](D:/Javascript/Obsidian/nyamgavaa/scripts/db-migrate.mjs)
- [scripts/db-migrate-status.mjs](D:/Javascript/Obsidian/nyamgavaa/scripts/db-migrate-status.mjs)
- [packages/db/schema/0001_initial.sql](D:/Javascript/Obsidian/nyamgavaa/packages/db/schema/0001_initial.sql)
- [packages/db/schema/0002_seed_dev_admin.sql](D:/Javascript/Obsidian/nyamgavaa/packages/db/schema/0002_seed_dev_admin.sql)
- [packages/db/schema/0003_supplier_onboarding.sql](D:/Javascript/Obsidian/nyamgavaa/packages/db/schema/0003_supplier_onboarding.sql)

### 3. Supplier Invite-Only Onboarding Slice

This slice is now implemented end-to-end at the application layer.

Implemented capabilities:

- Admin can issue supplier invitations.
- Previous outstanding invite for the same email is revoked before a new one is issued.
- Supplier can open invite URL and submit onboarding data.
- Supplier onboarding creates:
  - supplier user if needed
  - supplier company
  - supplier owner membership
  - service lanes for `CN` and/or `KR`
  - pending verification checklist items
- Admin can review:
  - supplier profile
  - service lanes
  - invitation history
  - verification checklist
- Admin can update verification item status.
- Admin can apply supplier decisions:
  - `approve`
  - `activate`
  - `suspend`
  - `reject`

Business rules implemented:

- Approval requires all verification items to be non-pending and non-failed.
- Activation requires supplier verification status to already be `approved`.
- `approve` changes onboarding status to `approved`.
- `activate` changes onboarding status to `active`.
- Onboarding token usage is checked in a transaction to reduce replay risk.

Key files:

- [apps/web/src/server/suppliers/repository.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/server/suppliers/repository.ts)
- [apps/web/src/app/admin/page.tsx](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/admin/page.tsx)
- [apps/web/src/app/admin/suppliers/page.tsx](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/admin/suppliers/page.tsx)
- [apps/web/src/app/admin/suppliers/[supplierId]/page.tsx](<D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/admin/suppliers/[supplierId]/page.tsx>)
- [apps/web/src/app/supplier/onboarding/page.tsx](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/supplier/onboarding/page.tsx)
- [apps/web/src/app/api/admin/supplier-invitations/route.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/admin/supplier-invitations/route.ts)
- [apps/web/src/app/api/admin/suppliers/[supplierId]/verification/route.ts](<D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/admin/suppliers/[supplierId]/verification/route.ts>)
- [apps/web/src/app/api/admin/suppliers/[supplierId]/decision/route.ts](<D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/admin/suppliers/[supplierId]/decision/route.ts>)
- [apps/web/src/app/api/supplier-onboarding/complete/route.ts](D:/Javascript/Obsidian/nyamgavaa/apps/web/src/app/api/supplier-onboarding/complete/route.ts)

## Expected Working Routes

- `/login`
- `/admin`
- `/admin/suppliers`
- `/admin/suppliers/[supplierId]`
- `/supplier/onboarding?token=...`

## Environment Expectations

Important env vars are in `.env.example`.

Most important:

- `AUTH_SECRET`
- `DATABASE_URL`
- `DEV_AUTH_ENABLED`

Current default DB fallback in code:

- `postgres://postgres:postgres@localhost:5432/cargo_ai`

## Validation Already Done

Command run successfully:

```powershell
npm.cmd run ci
```

That currently validates:

- placeholder lint scripts
- TypeScript typecheck across workspaces
- placeholder tests

## What Has Not Been Done Yet

### Database Runtime Validation

- No live Postgres instance was provisioned in this session.
- `db:migrate` was not run against a real database in this session.
- The supplier onboarding feature is coded, but runtime DB behavior still needs live migration verification.

### Auth Hardening

- No production auth provider is wired yet.
- Signed cookie auth is only a foundation, not final production auth.
- No passwordless/email provider/OAuth integration exists yet.

### Testing Gaps

- No real unit tests yet.
- No integration tests yet.
- No Playwright or end-to-end coverage yet.
- No real lint configuration yet.

### Product Surface Not Started Yet

- buyer request creation
- quote submission by suppliers
- quote comparison
- order tracking domain
- verified reviews
- complaint workflow
- pricing templates CRUD and usage

## Known Risks and Caveats

- Admin supplier pages handle DB load errors by showing a visible message instead of crashing, but they still depend on the schema existing.
- `supplier_verifications.status` uses text checks in SQL rather than a dedicated enum. That is acceptable for now but may be worth formalizing later.
- Invitation link is shown directly in admin UI after creation. There is no email delivery service yet.
- `supplier_user` accounts created through invite flow use `auth_provider_id = invite:<email>` as a temporary placeholder.
- No deduplicated supplier company matching exists beyond the invited email.
- No idempotency handling exists for repeated browser posts other than token acceptance checks.

## Suggested Next Step For The Next Session

The most sensible next slice is:

1. Provision a real local or staging Postgres instance.
2. Run migrations and verify runtime flow manually.
3. Build `pricing templates + supplier quote input` next.

Reason:

- supplier onboarding is now the first real operational workflow
- pricing is the next missing piece before quote comparison can exist
- it is still inside the same supplier operations domain, so context switching stays low

## Recommended Immediate Commands For The Next Session

If Postgres is available:

```powershell
npm.cmd run db:migrate:status
npm.cmd run db:migrate
npm.cmd run ci
```

Then run the web app:

```powershell
npm.cmd run dev:web
```

Manual sanity checks:

1. Log in as `admin@cargoai.local` or `ops@cargoai.local`
2. Open `/admin/suppliers`
3. Create an invite
4. Open the generated onboarding URL
5. Submit a supplier with at least one lane
6. Return to admin supplier console
7. Review verifications
8. Approve and then activate

## If The Next Session Continues Coding

Recommended implementation target:

- Add `pricing_templates` management UI under admin or supplier console
- Add supplier-facing quote input structures
- Define first quote response schema for buyer request matching

Recommended non-coding target:

- Create `ADR-002 Supplier Pricing Model`
- Create `ADR-003 Quote Lifecycle State Machine`

## Notes For Future Codex

- Treat this as a greenfield codebase with a planning vault attached to it.
- Preserve the SQL-first migration approach unless the user explicitly asks to move to an ORM-driven migration workflow.
- Keep the architecture conservative. The current direction is intentionally simple and operationally pragmatic.
- Do not re-open the MVP scope on payment or open supplier onboarding unless the user explicitly changes the product decision.
