-- =====================================================================
-- ITALIA CHIAMÒ — 0004: accesso e registrazione
-- - Profilo creato automaticamente alla registrazione (Supabase Auth)
-- - Cancellazione dell'account da parte dell'utente (diritto all'oblio):
--   email e dati personali spariscono, i voti restano solo come numeri anonimi
-- =====================================================================

-- I voti sopravvivono alla cancellazione dell'account, ma senza legame con la persona.
alter table votes alter column user_id drop not null;
alter table votes drop constraint votes_user_id_fkey;
alter table votes add constraint votes_user_id_fkey foreign key (user_id) references auth.users(id) on delete set null;

-- Profilo automatico per ogni nuovo account (anche quelli anonimi degli ospiti).
create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- L'utente cancella il proprio account. Le aziende con abbonamento attivo devono prima disdirlo.
create or replace function delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  if exists (select 1 from subscriptions where business_id = v_uid and paid_until > now() and not canceled) then
    raise exception 'ACTIVE_SUBSCRIPTION' using errcode = 'P0001';
  end if;
  delete from auth.users where id = v_uid; -- profilo, giornate, proposte, condivisioni: cancellati a cascata
end;
$$;

revoke all on function delete_my_account() from public;
grant execute on function delete_my_account() to authenticated;
