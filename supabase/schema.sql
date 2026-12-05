-- Run this script in the Supabase SQL Editor before deploying the app.
create table if not exists public.team_members (
  id text primary key,
  name text not null,
  role text not null,
  domain text not null check (domain in ('Core', 'Tech', 'PR and Marketing', 'Media', 'Design', 'Documentation', 'Research')),
  dept text not null,
  year text not null,
  sort_order bigint not null default 0,
  created_at timestamptz not null default now()
);

alter table public.team_members add column if not exists sort_order bigint not null default 0;

create table if not exists public.admin_users (
  id uuid primary key,
  username text not null unique,
  password_salt text not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  setting_key text primary key,
  setting_value text not null
);

insert into public.app_settings (setting_key, setting_value)
values ('initial_team_seeded', 'false')
on conflict (setting_key) do nothing;

alter table public.team_members enable row level security;
alter table public.admin_users enable row level security;
alter table public.app_settings enable row level security;

revoke all on table public.team_members from anon, authenticated;
revoke all on table public.admin_users from anon, authenticated;
revoke all on table public.app_settings from anon, authenticated;
grant all on table public.team_members to service_role;
grant all on table public.admin_users to service_role;
grant all on table public.app_settings to service_role;
