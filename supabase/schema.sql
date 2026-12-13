-- Run once in the Supabase SQL editor.
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users on delete cascade,
  name text not null default 'My workspace',
  plan text not null default 'free' check (plan in ('free','growth','pro','enterprise')),
  plan_note text,
  webhook_url text,
  created_at timestamptz not null default now()
);
create or replace function public.my_org() returns uuid language sql stable security definer set search_path = public as
$$ select id from organizations where owner_id = auth.uid() $$;

create table public.agents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  name text not null, language text not null default 'en-US', tone text not null default 'warm',
  playbook text not null default '', criteria text not null default '', guardrails text not null default '',
  created_at timestamptz not null default now()
);
create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  name text not null, email text, phone text, company text, notes text,
  restricted boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  title text not null, content text not null, file_path text,
  created_at timestamptz not null default now()
);
create table public.calls (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null default public.my_org() references public.organizations on delete cascade,
  agent_id uuid references public.agents on delete set null,
  contact_id uuid references public.contacts on delete set null,
  transcript jsonb not null default '[]', outcome text, score int, summary text, improvements jsonb not null default '[]',
  created_at timestamptz not null default now()
);
create table public.usage_events (
  id bigint generated always as identity primary key,
  org_id uuid not null references public.organizations on delete cascade,
  created_at timestamptz not null default now()
);
create table public.demo_requests (
  id bigint generated always as identity primary key,
  first_name text check (length(first_name) <= 80), last_name text check (length(last_name) <= 80),
  email text not null check (length(email) < 200),
  volume text check (length(volume) <= 40), crm text check (length(crm) <= 80), source text check (length(source) <= 80),
  created_at timestamptz not null default now()
);
create index on public.agents (org_id);
create index on public.contacts (org_id, created_at desc);
create index on public.documents (org_id);
create index on public.calls (org_id, created_at desc);
create index on public.usage_events (org_id, created_at);

alter table public.organizations enable row level security;
alter table public.agents enable row level security;
alter table public.contacts enable row level security;
alter table public.documents enable row level security;
alter table public.calls enable row level security;
alter table public.usage_events enable row level security;
alter table public.demo_requests enable row level security;

create policy own_org_read on public.organizations for select using (owner_id = auth.uid());
create policy own_org_update on public.organizations for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
-- Users may rename and set a webhook, but never change their own plan.
revoke insert, update, delete on public.organizations from anon, authenticated;
grant update (name, webhook_url) on public.organizations to authenticated;

create policy tenant on public.agents for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy tenant on public.contacts for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy tenant on public.documents for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy tenant on public.calls for all using (org_id = public.my_org()) with check (org_id = public.my_org());
create policy tenant_read on public.usage_events for select using (org_id = public.my_org());
create policy anyone_can_request on public.demo_requests for insert to anon, authenticated with check (true);

-- Atomic usage limit: returns false when this month's allowance is used up.
create or replace function public.consume_call() returns boolean language plpgsql security definer set search_path = public as $$
declare o organizations; used int; cap int;
begin
  select * into o from organizations where owner_id = auth.uid() for update;
  if o.id is null then return false; end if;
  cap := case o.plan when 'growth' then 500 when 'pro' then 2000 when 'enterprise' then 10000 else 20 end;
  select count(*) into used from usage_events where org_id = o.id and created_at >= date_trunc('month', now());
  if used >= cap then return false; end if;
  insert into usage_events (org_id) values (o.id);
  return true;
end $$;
revoke execute on function public.consume_call() from public, anon;
grant execute on function public.consume_call() to authenticated;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into organizations (owner_id, name) values (new.id, coalesce(nullif(new.raw_user_meta_data->>'company',''), 'My workspace'));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

insert into storage.buckets (id, name, public) values ('knowledge','knowledge',false) on conflict do nothing;
create policy knowledge_tenant on storage.objects for all to authenticated
  using (bucket_id = 'knowledge' and (storage.foldername(name))[1] = public.my_org()::text)
  with check (bucket_id = 'knowledge' and (storage.foldername(name))[1] = public.my_org()::text);

-- Now run upgrade.sql (current plans and table privileges).
-- Manual activation, ONLY after confirming the payment in your payment provider:
-- update public.organizations set plan='starter', plan_note='invoice #123' where owner_id=(select id from auth.users where email='customer@example.com');
