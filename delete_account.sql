-- Gharwise on-phone app: "Delete my account" from inside the app (Apple 5.1.1(v), Google account deletion).
-- Run once in Supabase → SQL Editor. Deletes the caller's login; every lm_* row tied to it goes with it
-- (lm_users, lm_usage, family membership, synced items, mail, groups, invites, push tokens all cascade).
create or replace function lm_delete_me() returns boolean
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not logged in'; end if;
  begin perform lm_family_leave(); exception when others then null; end;
  delete from auth.users where id = auth.uid();
  return true;
end $$;
revoke all on function lm_delete_me() from public, anon;
grant execute on function lm_delete_me() to authenticated;
