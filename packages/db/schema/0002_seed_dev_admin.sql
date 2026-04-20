insert into users (
  auth_provider_id,
  email,
  role,
  status
)
values (
  'dev-admin-seed',
  'admin@cargoai.local',
  'super_admin',
  'active'
)
on conflict (email) do nothing;
