-- Run once in Supabase → SQL Editor
create table if not exists public.plan_docs (
  path text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.plan_docs enable row level security;  -- no policies: only the server (service key) can read/write

insert into storage.buckets (id, name, public) values ('drawings','drawings', true)
on conflict (id) do nothing;
