-- Run in Supabase SQL editor before configuring the application.
create table if not exists public.commute_state (
 user_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload) = 'object'),
 revision bigint not null check (revision > 0)
);
alter table public.commute_state enable row level security;
revoke all on public.commute_state from anon;
grant select, insert, update, delete on public.commute_state to authenticated;
