-- ============================================================================
-- Admin: show each user's name, and let an admin delete a user.
-- Run this once in Supabase -> SQL Editor. The name is sent by the app (lm_set_name) so the owner can see who is who.
-- ============================================================================
alter table lm_usage add column if not exists name text;

create or replace function lm_set_name(n text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not logged in'; end if;
  update lm_usage set name = nullif(left(trim(n), 60), '') where user_id = auth.uid();
end $$;

create or replace function admin_local_names() returns jsonb
language plpgsql security definer set search_path = public, admin, auth stable as $$
begin
  if not exists (select 1 from admin.admins a join auth.users u on lower(u.email) = lower(a.email) where u.id = auth.uid()) then
    raise exception 'not allowed';
  end if;
  return (select coalesce(jsonb_object_agg(au.phone, u.name), '{}'::jsonb)
            from lm_usage u join auth.users au on au.id = u.user_id where u.name is not null);
end $$;

-- deletes the account and everything it synced (family items, groups, invites, usage). Payments on the person's own phone are not touched.
create or replace function admin_delete_local_user(p_phone text) returns boolean
language plpgsql security definer set search_path = public, admin, auth as $$
declare uid uuid;
begin
  if not exists (select 1 from admin.admins a join auth.users u on lower(u.email) = lower(a.email) where u.id = auth.uid()) then
    raise exception 'not allowed';
  end if;
  select id into uid from auth.users where regexp_replace(coalesce(phone, ''), '\D', '', 'g') = regexp_replace(coalesce(p_phone, ''), '\D', '', 'g') limit 1;
  if uid is null then return false; end if;
  if uid = auth.uid() then raise exception 'you cannot delete yourself'; end if;
  delete from auth.users where id = uid;
  return true;
end $$;

revoke all on function lm_set_name(text), admin_local_names(), admin_delete_local_user(text) from public, anon;
grant execute on function lm_set_name(text), admin_local_names(), admin_delete_local_user(text) to authenticated;
