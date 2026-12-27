-- Run after portfolio-counters.sql, in the same Supabase project.
-- No password, service key, or changes to Vault tables are needed.
begin;

-- Let the existing NOLOGIN counter role own just this API function.
grant portfolio_counter_api to current_user;
grant create on schema public to portfolio_counter_api;

create function public.classic_portfolio_counters(p_browser uuid, p_heart boolean default null)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  if p_browser is null or p_browser::text !~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$' then
    raise exception 'Invalid browser ID' using errcode = '22023';
  end if;

  return (
    select pg_catalog.jsonb_build_object(
      'visits', counts.visits::text,
      'hearts', counts.hearts::text,
      'liked', counts.liked
    )
    from portfolio_counters.record(p_browser, p_heart) as counts
  );
end;
$$;

revoke all on function public.classic_portfolio_counters(uuid, boolean)
  from public, anon, authenticated, service_role;
grant execute on function public.classic_portfolio_counters(uuid, boolean) to anon;

alter function public.classic_portfolio_counters(uuid, boolean) owner to portfolio_counter_api;
revoke create on schema public from portfolio_counter_api;
revoke portfolio_counter_api from current_user;
notify pgrst, 'reload schema';
commit;
