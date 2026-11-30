-- Run after schema.sql.
drop policy if exists own_state on public.commute_state;
create policy own_state on public.commute_state for all to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
