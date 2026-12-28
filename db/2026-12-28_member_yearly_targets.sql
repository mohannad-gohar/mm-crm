-- v217: yearly sales target per team member (set by the owner on the Team page)
alter table public.profiles add column if not exists targets jsonb not null default '{}'::jsonb;
-- my_profile() and team_admin() now also return 'targets'.
-- set_member_target(p_owner uuid, p_year int, p_amount numeric): owner only; 0/null removes that year.
