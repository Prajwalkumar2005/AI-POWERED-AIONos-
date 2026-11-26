-- AionOS website: one table for every kind of lead (waitlist today; beta and contact later).
-- Run this in the Supabase SQL editor, or with the Supabase CLI: supabase db push

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  email       text not null check (char_length(email) <= 254),
  type        text not null default 'waitlist' check (type in ('waitlist', 'beta', 'contact')),
  source      text not null default 'website',
  created_at  timestamptz not null default now()
);

-- One signup per email per lead type (case-insensitive). The server action relies on
-- this to answer "you're already on the list" (Postgres error 23505).
create unique index if not exists leads_email_type_key on public.leads (lower(email), type);

-- Row-level security on, with no policies: the public (anon) key can't read or write.
-- Only the server, using the service role key, can insert rows.
alter table public.leads enable row level security;
