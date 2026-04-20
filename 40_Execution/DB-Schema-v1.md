---
type: database-spec
status: draft-ready
version: v1
created: 2026-04-20
updated: 2026-04-20
project: Cargo AI
related:
  - "[[CargoAIProjectImplementationSpecs]]"
  - "[[ADR-001 Architecture Decision]]"
---

# DB Schema v1

## 1. Scope and Assumptions

This schema is for Cargo AI MVP only.

Locked assumptions:

- no payment ledger in MVP
- no escrow tables in MVP
- launch lanes limited to `CN -> MN` and `KR -> MN`
- supplier onboarding is invite-only
- tracking is manual but structured
- PostgreSQL is the only operational database

## 2. Schema Design Principles

1. Use `uuid` primary keys everywhere.
2. Use `snake_case` naming.
3. Use `timestamptz` for all timestamps.
4. Use explicit enums for stateful workflows.
5. Avoid soft delete for core workflow tables unless there is a clear business need.
6. Use append-only event tables for tracking, complaints, and audit.
7. Prefer normalized writes and derived read models.

## 3. Extensions and Baseline SQL Assumptions

Recommended extensions:

- `pgcrypto` for `gen_random_uuid()`
- `citext` if case-insensitive email handling is desired

Recommended timestamp pattern:

- every mutable table gets `created_at`
- every mutable table gets `updated_at`
- event tables use `created_at` or explicit event timestamps

## 4. Enum Definitions

Recommended enums:

```sql
create type user_role as enum ('buyer', 'supplier_user', 'ops_admin', 'super_admin');
create type user_status as enum ('active', 'suspended', 'invited');

create type supplier_onboarding_status as enum (
  'invited',
  'documents_pending',
  'under_review',
  'approved',
  'active',
  'suspended',
  'rejected'
);

create type supplier_verification_status as enum ('pending', 'approved', 'rejected', 'suspended');
create type supplier_membership_role as enum ('owner', 'manager', 'operator');
create type simple_status as enum ('active', 'revoked');

create type origin_country_code as enum ('CN', 'KR');
create type destination_country_code as enum ('MN');

create type transport_mode as enum ('air', 'surface', 'mixed');
create type service_type as enum ('standard', 'express', 'bulk');
create type price_basis as enum ('per_kg', 'flat', 'tiered', 'custom');

create type shipment_request_status as enum (
  'draft',
  'submitted',
  'collecting_quotes',
  'quoted',
  'selected',
  'converted_to_order',
  'cancelled',
  'expired'
);

create type quote_status as enum ('draft', 'submitted', 'accepted', 'declined', 'expired');

create type order_status as enum (
  'pending_supplier_confirmation',
  'confirmed',
  'item_received_at_origin_warehouse',
  'packed_or_consolidated',
  'departed_origin',
  'at_border_or_customs',
  'cleared_customs',
  'arrived_ub_hub',
  'out_for_delivery',
  'delivered',
  'delivery_exception',
  'cancelled',
  'disputed'
);

create type external_payment_mode as enum ('cash', 'bank_transfer', 'other', 'unknown');
create type external_payment_status as enum ('not_started', 'buyer_marked_paid', 'supplier_acknowledged', 'unknown');

create type tracking_event_type as enum (
  'order_confirmed',
  'item_received_at_origin_warehouse',
  'packed_or_consolidated',
  'departed_origin',
  'at_border_or_customs',
  'cleared_customs',
  'arrived_ub_hub',
  'out_for_delivery',
  'delivered',
  'delivery_exception'
);

create type thread_type as enum ('request', 'order_support', 'complaint');
create type thread_status as enum ('open', 'closed');
create type message_type as enum ('text', 'system', 'attachment');

create type moderation_status as enum ('pending', 'published', 'rejected');

create type complaint_category as enum (
  'delay',
  'no_update',
  'damaged_package',
  'missing_item',
  'pricing_discrepancy',
  'communication_problem',
  'delivery_issue',
  'suspicious_behavior'
);

create type complaint_severity as enum ('low', 'medium', 'high', 'critical');
create type complaint_status as enum (
  'open',
  'triaged',
  'awaiting_supplier_response',
  'awaiting_buyer_response',
  'resolved',
  'escalated',
  'rejected'
);

create type complaint_event_type as enum (
  'opened',
  'triaged',
  'supplier_replied',
  'buyer_replied',
  'admin_note',
  'resolved',
  'escalated'
);

create type notification_channel as enum ('in_app', 'email');
create type notification_status as enum ('queued', 'sent', 'failed', 'read');
create type notification_type as enum (
  'shipment_request_submitted',
  'quote_received',
  'quote_selected',
  'order_status_updated',
  'review_eligible',
  'complaint_opened',
  'complaint_updated',
  'supplier_status_changed'
);
```

## 5. Entity Relationship Diagram

```mermaid
erDiagram
  users ||--o| buyer_profiles : has
  users ||--o{ supplier_user_memberships : joins
  supplier_companies ||--o{ supplier_user_memberships : has
  supplier_companies ||--o{ supplier_verifications : has
  supplier_companies ||--o{ service_lanes : offers
  service_lanes ||--o{ pricing_templates : defines
  users ||--o{ shipment_requests : creates
  shipment_requests ||--o{ request_attachments : has
  shipment_requests ||--o{ quotes : receives
  supplier_companies ||--o{ quotes : submits
  quotes ||--|| orders : selected_into
  shipment_requests ||--o| orders : converts_to
  orders ||--o{ tracking_events : has
  orders ||--o| reviews : receives
  orders ||--o{ complaint_cases : can_have
  complaint_cases ||--o{ complaint_events : has
  conversation_threads ||--o{ messages : contains
  orders ||--o{ conversation_threads : relates
  complaint_cases ||--o{ conversation_threads : relates
  users ||--o{ notifications : receives
  supplier_companies ||--o{ supplier_scorecard_snapshots : has
  users ||--o{ audit_logs : performs
```

## 6. Table Definitions

## 6.1 `users`

Purpose:

- principal identity table for all actors

```sql
create table users (
  id uuid primary key default gen_random_uuid(),
  auth_provider_id text unique not null,
  email text unique not null,
  phone text,
  role user_role not null,
  status user_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Indexes:

- `unique(email)`
- `index(role)`

## 6.2 `buyer_profiles`

```sql
create table buyer_profiles (
  user_id uuid primary key references users(id) on delete cascade,
  display_name text not null,
  default_city text,
  preferred_contact_channel notification_channel,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

## 6.3 `supplier_companies`

```sql
create table supplier_companies (
  id uuid primary key default gen_random_uuid(),
  legal_name text not null,
  public_name text not null,
  registration_number text,
  verification_status supplier_verification_status not null default 'pending',
  onboarding_status supplier_onboarding_status not null default 'invited',
  country_base text not null default 'MN',
  description text,
  support_email text,
  support_phone text,
  verified_badge boolean not null default false,
  launched_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Recommended indexes:

- `(verification_status)`
- `(onboarding_status)`
- `(public_name)`

## 6.4 `supplier_user_memberships`

```sql
create table supplier_user_memberships (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid not null references supplier_companies(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  membership_role supplier_membership_role not null,
  status simple_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (supplier_company_id, user_id)
);
```

## 6.5 `supplier_invitations`

```sql
create table supplier_invitations (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid references supplier_companies(id) on delete set null,
  email text not null,
  token_hash text not null,
  status text not null check (status in ('sent', 'accepted', 'expired', 'revoked')),
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz not null default now()
);
```

Indexes:

- `(email, status)`
- `(expires_at)`

## 6.6 `supplier_verifications`

```sql
create table supplier_verifications (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid not null references supplier_companies(id) on delete cascade,
  check_type text not null check (check_type in (
    'identity',
    'business_doc',
    'lane_capability',
    'pricing_review',
    'sla_commitment'
  )),
  status text not null check (status in ('pending', 'passed', 'failed')),
  reviewed_by uuid references users(id) on delete set null,
  notes text,
  evidence_url text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
```

## 6.7 `service_lanes`

```sql
create table service_lanes (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid not null references supplier_companies(id) on delete cascade,
  origin_country origin_country_code not null,
  destination_country destination_country_code not null default 'MN',
  transport_mode transport_mode not null,
  service_type service_type not null,
  eta_min_days integer not null,
  eta_max_days integer not null,
  is_active boolean not null default true,
  supports_home_delivery boolean not null default true,
  supports_warehouse_pickup boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (eta_min_days > 0),
  check (eta_max_days >= eta_min_days)
);
```

Recommended unique constraint:

- `(supplier_company_id, origin_country, destination_country, transport_mode, service_type)`

## 6.8 `pricing_templates`

```sql
create table pricing_templates (
  id uuid primary key default gen_random_uuid(),
  service_lane_id uuid not null references service_lanes(id) on delete cascade,
  currency text not null,
  price_basis price_basis not null,
  base_price numeric(12,2),
  min_charge numeric(12,2),
  pricing_notes text,
  valid_from date not null,
  valid_to date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

## 6.9 `shipment_requests`

```sql
create table shipment_requests (
  id uuid primary key default gen_random_uuid(),
  buyer_user_id uuid not null references users(id) on delete restrict,
  origin_country origin_country_code not null,
  destination_city text not null,
  item_category text not null,
  item_description text not null,
  estimated_weight_kg numeric(10,2) not null,
  length_cm numeric(10,2),
  width_cm numeric(10,2),
  height_cm numeric(10,2),
  declared_value_amount numeric(12,2),
  declared_value_currency text,
  source_url text,
  special_handling_notes text,
  status shipment_request_status not null default 'draft',
  selected_quote_id uuid,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (estimated_weight_kg > 0)
);
```

Indexes:

- `(buyer_user_id, created_at desc)`
- `(origin_country, status)`

## 6.10 `request_attachments`

```sql
create table request_attachments (
  id uuid primary key default gen_random_uuid(),
  shipment_request_id uuid not null references shipment_requests(id) on delete cascade,
  storage_key text not null,
  mime_type text not null,
  file_size_bytes bigint not null,
  uploaded_by uuid not null references users(id) on delete restrict,
  created_at timestamptz not null default now()
);
```

## 6.11 `quotes`

```sql
create table quotes (
  id uuid primary key default gen_random_uuid(),
  shipment_request_id uuid not null references shipment_requests(id) on delete cascade,
  supplier_company_id uuid not null references supplier_companies(id) on delete restrict,
  service_lane_id uuid references service_lanes(id) on delete set null,
  quoted_price_amount numeric(12,2) not null,
  currency text not null,
  eta_min_days integer not null,
  eta_max_days integer not null,
  includes_customs_support boolean not null default false,
  quote_notes text,
  status quote_status not null default 'draft',
  valid_until timestamptz not null,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (eta_min_days > 0),
  check (eta_max_days >= eta_min_days)
);
```

Indexes:

- `(shipment_request_id, status)`
- `(supplier_company_id, created_at desc)`

## 6.12 `orders`

```sql
create table orders (
  id uuid primary key default gen_random_uuid(),
  shipment_request_id uuid not null references shipment_requests(id) on delete restrict,
  quote_id uuid not null unique references quotes(id) on delete restrict,
  buyer_user_id uuid not null references users(id) on delete restrict,
  supplier_company_id uuid not null references supplier_companies(id) on delete restrict,
  order_number text not null unique,
  status order_status not null default 'pending_supplier_confirmation',
  external_payment_mode external_payment_mode default 'unknown',
  external_payment_status external_payment_status not null default 'not_started',
  delivery_address_text text not null,
  promised_eta_min_days integer not null,
  promised_eta_max_days integer not null,
  confirmed_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Indexes:

- `(supplier_company_id, status)`
- `(buyer_user_id, status)`
- `(status, updated_at desc)`

## 6.13 `tracking_events`

```sql
create table tracking_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  event_type tracking_event_type not null,
  event_time timestamptz not null,
  reported_time timestamptz not null default now(),
  location_label text,
  details jsonb not null default '{}'::jsonb,
  source_type text not null check (source_type in ('supplier_manual', 'admin_manual', 'system_generated')),
  source_user_id uuid references users(id) on delete set null,
  created_at timestamptz not null default now()
);
```

Indexes:

- `(order_id, event_time asc)`
- `(event_type, reported_time desc)`

## 6.14 `conversation_threads`

```sql
create table conversation_threads (
  id uuid primary key default gen_random_uuid(),
  thread_type thread_type not null,
  shipment_request_id uuid references shipment_requests(id) on delete cascade,
  order_id uuid references orders(id) on delete cascade,
  complaint_case_id uuid,
  status thread_status not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Implementation note:

- `complaint_case_id` should be added after `complaint_cases` table exists.

## 6.15 `messages`

```sql
create table messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references conversation_threads(id) on delete cascade,
  sender_user_id uuid not null references users(id) on delete restrict,
  message_type message_type not null default 'text',
  body text not null,
  created_at timestamptz not null default now()
);
```

## 6.16 `reviews`

```sql
create table reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references orders(id) on delete restrict,
  buyer_user_id uuid not null references users(id) on delete restrict,
  supplier_company_id uuid not null references supplier_companies(id) on delete restrict,
  overall_rating smallint not null check (overall_rating between 1 and 5),
  speed_rating smallint check (speed_rating between 1 and 5),
  communication_rating smallint check (communication_rating between 1 and 5),
  accuracy_rating smallint check (accuracy_rating between 1 and 5),
  condition_rating smallint check (condition_rating between 1 and 5),
  review_text text not null,
  moderation_status moderation_status not null default 'pending',
  is_verified boolean not null default true,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Indexes:

- `(supplier_company_id, moderation_status)`

## 6.17 `complaint_cases`

```sql
create table complaint_cases (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete restrict,
  buyer_user_id uuid not null references users(id) on delete restrict,
  supplier_company_id uuid not null references supplier_companies(id) on delete restrict,
  category complaint_category not null,
  severity complaint_severity not null,
  status complaint_status not null default 'open',
  title text not null,
  description text not null,
  assigned_admin_user_id uuid references users(id) on delete set null,
  ai_summary text,
  ai_priority_score numeric(6,3),
  opened_at timestamptz not null default now(),
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Indexes:

- `(supplier_company_id, status)`
- `(assigned_admin_user_id, status)`
- `(severity, status)`

## 6.18 `complaint_events`

```sql
create table complaint_events (
  id uuid primary key default gen_random_uuid(),
  complaint_case_id uuid not null references complaint_cases(id) on delete cascade,
  event_type complaint_event_type not null,
  actor_user_id uuid references users(id) on delete set null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
```

## 6.19 `notifications`

```sql
create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  channel notification_channel not null,
  type notification_type not null,
  payload jsonb not null default '{}'::jsonb,
  status notification_status not null default 'queued',
  scheduled_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Indexes:

- `(user_id, status, created_at desc)`
- `(status, scheduled_at asc)`

## 6.20 `supplier_scorecard_snapshots`

```sql
create table supplier_scorecard_snapshots (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid not null references supplier_companies(id) on delete cascade,
  snapshot_date date not null,
  quote_response_sla_hours numeric(8,2),
  tracking_compliance_pct numeric(5,2),
  complaint_rate_pct numeric(5,2),
  average_rating numeric(5,2),
  completed_orders_count integer not null default 0,
  created_at timestamptz not null default now(),
  unique (supplier_company_id, snapshot_date)
);
```

## 6.21 `audit_logs`

```sql
create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references users(id) on delete set null,
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  before_value jsonb,
  after_value jsonb,
  created_at timestamptz not null default now()
);
```

Indexes:

- `(entity_type, entity_id, created_at desc)`
- `(actor_user_id, created_at desc)`

## 7. Relationship Rules and Domain Constraints

Critical business rules:

1. A shipment request may receive many quotes.
2. A quote belongs to one supplier and one request.
3. One selected quote creates one order.
4. One order may receive many tracking events.
5. One order may receive at most one verified review.
6. One order may have multiple complaint events, but complaint lifecycle must stay explicit.
7. Supplier public trust metrics must be derived from completed order history, not manually entered values.

## 8. Important Derived Views

Recommended read models:

### `supplier_public_stats_vw`

Fields:

- supplier id
- average rating
- completed order count
- complaint rate
- tracking compliance
- average quote response time

### `stale_orders_vw`

Fields:

- order id
- last tracking event time
- expected next milestone age threshold
- overdue flag

### `admin_complaint_queue_vw`

Fields:

- complaint id
- severity
- age in hours
- supplier name
- assigned admin
- latest message timestamp

## 9. Migration Order

Recommended migration order:

1. enums
2. users
3. buyer_profiles
4. supplier_companies
5. supplier_user_memberships
6. supplier_invitations
7. supplier_verifications
8. service_lanes
9. pricing_templates
10. shipment_requests
11. request_attachments
12. quotes
13. orders
14. tracking_events
15. conversation_threads
16. messages
17. reviews
18. complaint_cases
19. complaint_events
20. alter `conversation_threads` to add complaint foreign key if deferred
21. notifications
22. supplier_scorecard_snapshots
23. audit_logs

## 10. Seed Data Requirements

Required seeds:

- one `super_admin`
- one `ops_admin`
- complaint category labels
- origin countries `CN`, `KR`
- shipment category taxonomy
- milestone display labels
- 1-2 sample suppliers
- service lane examples for both China and Korea

## 11. Guardrails for Implementation

1. Do not add payment tables in MVP migrations.
2. Do not store mutable aggregate counters as the source of truth if they can be derived from core records.
3. Do not allow status transitions in UI that are not validated in the domain layer.
4. Do not bypass audit logging for admin actions that affect trust or supplier state.
5. Do not let AI output persist directly into complaint or moderation state without review.

## 12. Open Items for v1.1, Not Blocking v1

- address normalization strategy for Mongolia delivery addresses
- optional region tables for non-Ulaanbaatar expansion
- full-text search strategy across supplier pages and support threads
- archival policy for inactive notifications and old attachments

## 13. Final Implementation Note

Schema v1 is intentionally strict on trust-sensitive workflows and intentionally simple on financial concerns. That is the correct tradeoff for Cargo AI MVP.
