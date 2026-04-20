create extension if not exists pgcrypto;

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

create table buyer_profiles (
  user_id uuid primary key references users(id) on delete cascade,
  display_name text not null,
  default_city text,
  preferred_contact_channel text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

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

create index idx_users_role on users(role);
create index idx_supplier_companies_verification_status on supplier_companies(verification_status);
create index idx_supplier_companies_onboarding_status on supplier_companies(onboarding_status);
create index idx_audit_logs_entity on audit_logs(entity_type, entity_id, created_at desc);

