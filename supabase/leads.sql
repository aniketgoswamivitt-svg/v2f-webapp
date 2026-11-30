-- Callback leads from the website. Run this once in the Supabase SQL editor of V2F's own project.
-- Row level security is on with no policies, so the public (anon) key can neither read nor write
-- this table; only the server's service-role key, kept in .env.local, can.

create table if not exists public.leads (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text    not null,
  mobile      text    not null check (mobile ~ '^[6-9][0-9]{9}$'),
  city        text    not null,
  salary      bigint  not null check (salary > 0),
  amount      bigint  not null check (amount > 0),
  call_time   text    not null,
  consent     boolean not null check (consent),
  source      text    not null default 'website',
  status      text    not null default 'new'
);

alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
