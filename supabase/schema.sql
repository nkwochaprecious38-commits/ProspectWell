-- ProspectWell schema. Run once in Supabase Dashboard > SQL Editor.
-- All tables use the pw_ prefix because this project is shared with other apps.

create table if not exists public.pw_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, job_title text,
  plan text not null default 'free' check (plan in ('free','basic','professional','organization')),
  credits_total int not null default 100, credits_used int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.pw_contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  first_name text not null, last_name text, email text, phone text,
  title text, company text, industry text, country text, linkedin text,
  stage text not null default 'new' check (stage in ('new','contacted','replied','meeting','won','lost')),
  score int not null default 0, notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.pw_lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, created_at timestamptz not null default now()
);
create table if not exists public.pw_list_members (
  list_id uuid references public.pw_lists(id) on delete cascade,
  contact_id uuid references public.pw_contacts(id) on delete cascade,
  primary key (list_id, contact_id)
);
create table if not exists public.pw_sequences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, status text not null default 'draft' check (status in ('draft','active','paused')),
  steps jsonb not null default '[]'::jsonb, created_at timestamptz not null default now()
);
create table if not exists public.pw_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  contact_id uuid references public.pw_contacts(id) on delete set null,
  title text not null, due date, done boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.pw_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 0, meta jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.pw_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.pw_contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text, email text, message text, created_at timestamptz not null default now()
);

-- Row Level Security: users only see their own rows.
do $$ declare t text; begin
  foreach t in array array['pw_contacts','pw_lists','pw_sequences','pw_tasks','pw_usage_events','pw_notifications'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists own_all on public.%I', t);
    execute format('create policy own_all on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

alter table public.pw_profiles enable row level security;
drop policy if exists p_sel on public.pw_profiles; drop policy if exists p_upd on public.pw_profiles;
create policy p_sel on public.pw_profiles for select to authenticated using (id = auth.uid());
-- Users may edit only descriptive columns; plan/credits are writable only via service role / security-definer fns.
create policy p_upd on public.pw_profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
revoke update on public.pw_profiles from authenticated;
grant select on public.pw_profiles to authenticated;
grant update (full_name, company, job_title) on public.pw_profiles to authenticated;

drop trigger if exists pw_guard_profile on public.pw_profiles;
alter table public.pw_list_members enable row level security;
drop policy if exists lm_all on public.pw_list_members;
create policy lm_all on public.pw_list_members for all to authenticated
  using (exists (select 1 from public.pw_lists l where l.id = list_id and l.user_id = auth.uid()))
  with check (exists (select 1 from public.pw_lists l where l.id = list_id and l.user_id = auth.uid()));
grant select, insert, delete on public.pw_list_members to authenticated;

alter table public.pw_contact_requests enable row level security;
drop policy if exists cr_ins on public.pw_contact_requests;
create policy cr_ins on public.pw_contact_requests for insert to anon, authenticated with check (true);
grant insert on public.pw_contact_requests to anon, authenticated;

-- Auto-create a profile on signup.
create or replace function public.pw_new_user() returns trigger language plpgsql security definer as $$
begin
  insert into public.pw_profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict do nothing; return new;
end $$;
drop trigger if exists pw_on_signup on auth.users;
create trigger pw_on_signup after insert on auth.users for each row execute function public.pw_new_user();
-- Backfill existing auth users (e.g. ones created before this script ran).
insert into public.pw_profiles (id, email) select id, email from auth.users on conflict do nothing;

-- Spend credits atomically (server-side check; cannot go negative).
create or replace function public.pw_spend_credits(p_amount int, p_kind text) returns boolean
language plpgsql security definer as $$
declare ok boolean;
begin
  update public.pw_profiles set credits_used = credits_used + p_amount
   where id = auth.uid() and credits_used + p_amount <= credits_total returning true into ok;
  if ok then insert into public.pw_usage_events(user_id, kind, credits) values (auth.uid(), p_kind, p_amount); end if;
  return coalesce(ok, false);
end $$;
grant execute on function public.pw_spend_credits(int, text) to authenticated;
