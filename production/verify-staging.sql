-- Run as database administrator on isolated staging after all three migrations.
-- Transaction rolls back synthetic rate and revocation records.
begin;
do $$
declare t text; role_name text; b text := 'fdx-staging-check-' || gen_random_uuid()::text;
begin
 foreach t in array array['fdx_leads','fdx_rate_windows','fdx_revoked_sessions'] loop
  if not exists(select 1 from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname=t and c.relrowsecurity) then raise exception 'Missing RLS: %',t; end if;
  foreach role_name in array array['anon','authenticated'] loop
   if has_table_privilege(role_name,'public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') then raise exception 'Unexpected privilege: % %',role_name,t; end if;
  end loop;
 end loop;
 if has_function_privilege('anon','public.fdx_rate_take(text,integer)','EXECUTE') or has_function_privilege('authenticated','public.fdx_rate_take(text,integer)','EXECUTE') then raise exception 'Public rate RPC access'; end if;
 if not has_function_privilege('service_role','public.fdx_rate_take(text,integer)','EXECUTE') then raise exception 'Missing service RPC access'; end if;
 if public.fdx_rate_take(b,1) is distinct from true or public.fdx_rate_take(b,1) is distinct from false then raise exception 'Rate limiter failed'; end if;
 if not has_table_privilege('service_role','public.fdx_leads','INSERT') or not has_table_privilege('service_role','public.fdx_revoked_sessions','INSERT') or not has_table_privilege('service_role','public.fdx_revoked_sessions','SELECT') then raise exception 'Missing backend privilege'; end if;
end $$;
rollback;
