-- Run in a new Supabase project after review. No public lead access.
create table public.fdx_leads (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 name text not null check (char_length(name) between 1 and 100),
 email text not null check (char_length(email) between 3 and 254),
 company text not null check (char_length(company) between 1 and 150),
 capability text not null check (char_length(capability) between 1 and 150),
 budget text not null check (char_length(budget) between 1 and 100),
 challenge text not null check (char_length(challenge) between 1 and 2000),
 consent boolean not null check (consent)
);
alter table public.fdx_leads enable row level security;
revoke all on public.fdx_leads from anon, authenticated;
grant select, insert, delete on public.fdx_leads to service_role;
-- Access only through trusted server-side code or authorized database administration.
