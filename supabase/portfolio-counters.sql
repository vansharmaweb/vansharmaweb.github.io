-- Apply once, explicitly, in the shared project. This does not modify Vault objects.
begin;
create role portfolio_counter_api noinherit nologin;
create schema portfolio_counters;
revoke all on schema portfolio_counters from public, anon, authenticated;

create table portfolio_counters.visitors (browser_id uuid primary key);
create table portfolio_counters.hearts (
  browser_id uuid primary key references portfolio_counters.visitors (browser_id)
);
create table portfolio_counters.totals (
  singleton boolean primary key check (singleton),
  visits bigint not null default 0 check (visits >= 0),
  hearts bigint not null default 0 check (hearts >= 0)
);
insert into portfolio_counters.totals (singleton) values (true);
revoke all on all tables in schema portfolio_counters from public, anon, authenticated;

create function portfolio_counters.record(p_browser uuid, p_heart boolean)
returns table (visits bigint, hearts bigint, liked boolean)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  new_visit integer;
  heart_delta integer := 0;
begin
  -- Serialize mutations so the response always describes a consistent snapshot.
  perform 1 from portfolio_counters.totals where singleton for update;
  insert into portfolio_counters.visitors values (p_browser) on conflict do nothing;
  get diagnostics new_visit = row_count;
  if p_heart is true then
    insert into portfolio_counters.hearts values (p_browser) on conflict do nothing;
    get diagnostics heart_delta = row_count;
  elsif p_heart is false then
    delete from portfolio_counters.hearts where browser_id = p_browser;
    get diagnostics heart_delta = row_count;
    heart_delta := -heart_delta;
  end if;
  if new_visit <> 0 or heart_delta <> 0 then
    update portfolio_counters.totals as t
      set visits = t.visits + new_visit, hearts = t.hearts + heart_delta
      where t.singleton;
  end if;
  return query select t.visits, t.hearts, exists (
    select 1 from portfolio_counters.hearts where browser_id = p_browser
  ) from portfolio_counters.totals as t where t.singleton;
end;
$$;

revoke all on function portfolio_counters.record(uuid, boolean) from public, anon, authenticated;
grant usage on schema portfolio_counters to portfolio_counter_api;
grant insert on portfolio_counters.visitors to portfolio_counter_api;
grant select, insert, delete on portfolio_counters.hearts to portfolio_counter_api;
grant select, update (visits, hearts) on portfolio_counters.totals to portfolio_counter_api;
grant execute on function portfolio_counters.record(uuid, boolean) to portfolio_counter_api;
commit;
