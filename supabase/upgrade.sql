-- Run after schema.sql. Safe to run more than once.

-- Plans: free, starter ($47), plus ($57), pro ($97), enterprise (arranged manually).
alter table public.organizations drop constraint if exists organizations_plan_check;
update public.organizations set plan = 'starter' where plan = 'growth';
alter table public.organizations add constraint organizations_plan_check check (plan in ('free','starter','plus','pro','enterprise'));
alter table public.organizations add column if not exists stripe_customer_id text;
alter table public.organizations add column if not exists stripe_subscription_id text;

-- Table privileges. Row-level security still limits which rows each user sees.
grant usage on schema public to anon, authenticated, service_role;
revoke insert, update, delete on public.organizations from anon, authenticated;
grant select on public.organizations to authenticated;
grant update (name, webhook_url) on public.organizations to authenticated;
grant select, insert, update, delete on public.agents, public.contacts, public.documents, public.calls to authenticated;
grant select on public.usage_events to authenticated;
grant insert on public.demo_requests to anon, authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on function public.my_org() to authenticated;

create or replace function public.consume_call() returns boolean language plpgsql security definer set search_path = public as $$
declare o organizations; used int; cap int;
begin
  select * into o from organizations where owner_id = auth.uid() for update;
  if o.id is null then return false; end if;
  cap := case o.plan when 'starter' then 300 when 'plus' then 600 when 'pro' then 1500 when 'enterprise' then 10000 else 20 end;
  select count(*) into used from usage_events where org_id = o.id and created_at >= date_trunc('month', now());
  if used >= cap then return false; end if;
  insert into usage_events (org_id) values (o.id);
  return true;
end $$;
revoke execute on function public.consume_call() from public, anon;
grant execute on function public.consume_call() to authenticated;

-- Workspaces for any account created before the signup trigger existed.
insert into public.organizations (owner_id)
select id from auth.users u where not exists (select 1 from public.organizations o where o.owner_id = u.id);
