create table public.fdx_rate_windows (bucket text primary key, hits integer not null, expires_at timestamptz not null);
alter table public.fdx_rate_windows enable row level security;
revoke all on public.fdx_rate_windows from public, anon, authenticated;
create or replace function public.fdx_rate_take(p_bucket text,p_limit integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
 if p_limit < 1 or p_limit > 100 or length(p_bucket)>200 then return false; end if;
 insert into public.fdx_rate_windows as w(bucket,hits,expires_at) values(p_bucket,1,now()+interval '1 minute')
 on conflict(bucket) do update set hits=case when w.expires_at<=now() then 1 else least(w.hits+1,101) end, expires_at=case when w.expires_at<=now() then now()+interval '1 minute' else w.expires_at end returning hits into n;
 return n<=p_limit;
end; $$;
revoke all on function public.fdx_rate_take(text,integer) from public, anon, authenticated;
grant execute on function public.fdx_rate_take(text,integer) to service_role;
-- Schedule deletion of expired rows daily using privileged maintenance.
