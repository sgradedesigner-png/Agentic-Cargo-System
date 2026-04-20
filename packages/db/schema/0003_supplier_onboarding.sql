create type origin_country_code as enum ('CN', 'KR');
create type destination_country_code as enum ('MN');
create type transport_mode as enum ('air', 'surface', 'mixed');
create type service_type as enum ('standard', 'express', 'bulk');
create type price_basis as enum ('per_kg', 'flat', 'tiered', 'custom');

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

create table service_lanes (
  id uuid primary key default gen_random_uuid(),
  supplier_company_id uuid not null references supplier_companies(id) on delete cascade,
  origin_country origin_country_code not null,
  destination_country destination_country_code not null default 'MN',
  transport_mode transport_mode not null,
  service_type service_type not null default 'standard',
  eta_min_days integer not null,
  eta_max_days integer not null,
  is_active boolean not null default true,
  supports_home_delivery boolean not null default true,
  supports_warehouse_pickup boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (eta_min_days > 0),
  check (eta_max_days >= eta_min_days),
  unique (supplier_company_id, origin_country, destination_country, transport_mode, service_type)
);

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

create index idx_supplier_invitations_email_status on supplier_invitations(email, status);
create index idx_supplier_invitations_expires_at on supplier_invitations(expires_at);
create index idx_supplier_verifications_supplier on supplier_verifications(supplier_company_id, status);
create index idx_service_lanes_supplier on service_lanes(supplier_company_id, origin_country);
