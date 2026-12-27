create table public.fdx_revoked_sessions (session_id uuid primary key, revoked_at timestamptz not null default now());
alter table public.fdx_revoked_sessions enable row level security;
revoke all on public.fdx_revoked_sessions from public, anon, authenticated;
grant select, insert on public.fdx_revoked_sessions to service_role;
-- Retain revocations until all corresponding access and refresh tokens are invalid.
