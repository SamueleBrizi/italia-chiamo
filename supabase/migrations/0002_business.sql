-- =====================================================================
-- ITALIA CHIAMÒ — 0002: account aziendali, abbonamenti, origine delle domande
-- - Distinzione cittadino / azienda alla registrazione
-- - Verifica dell'azienda (controllo P.IVA + VIES + redazione)
-- - Primo mese gratis, poi abbonamento (stato scritto SOLO dal webhook Stripe
--   con la service_role, mai dal client)
-- - Livello massimo e 3 sondaggi al giorno per le aziende verificate e paganti
-- - Etichetta di origine sulle domande: redazione / community / azienda
-- =====================================================================

create type account_type        as enum ('cittadino', 'azienda');
create type verification_status as enum ('in_verifica', 'verificata', 'respinta');
create type question_origin     as enum ('redazione', 'community', 'azienda');
create type poll_type           as enum ('abitudini', 'prodotto', 'servizio');

alter table profiles add column account_type account_type not null default 'cittadino';
-- Il tipo di account si cambia solo tramite register_business() (security definer):
-- la colonna NON è tra quelle aggiornabili concesse in 0001.

alter table app_settings
  add column business_trial_days      int not null default 30,
  add column business_price_cents     int not null default 2000,
  add column business_polls_per_day   int not null default 3;

-- ---------- Controllo formale della partita IVA italiana ----------
create or replace function is_valid_it_vat(p text) returns boolean
language plpgsql immutable as $$
declare
  s int := 0; d int; office int;
begin
  if p is null or p !~ '^[0-9]{11}$' or p = '00000000000' then return false; end if;
  office := substring(p from 8 for 3)::int;
  if not (office between 1 and 100 or office in (120, 121, 888, 999)) then return false; end if;
  for i in 1..10 loop
    d := substring(p from i for 1)::int;
    if i % 2 = 0 then d := d * 2; if d > 9 then d := d - 9; end if; end if;
    s := s + d;
  end loop;
  return (10 - s % 10) % 10 = substring(p from 11 for 1)::int;
end;
$$;

-- ---------- Aziende ----------
create table businesses (
  user_id           uuid primary key references auth.users(id) on delete cascade,
  company_name      text not null check (char_length(company_name) between 2 and 120),
  vat_number        text not null unique check (is_valid_it_vat(vat_number)),
  sector            text not null,
  city              text not null,
  email             text not null,
  website           text,
  contact_name      text not null,
  brand_color       text not null default '#17212B' check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  logo_path         text,
  verification      verification_status not null default 'in_verifica',
  verification_note text,
  -- esito del controllo automatico VIES (Edge Function con service_role)
  vies_valid        boolean,
  vies_name         text,
  vies_checked_at   timestamptz,
  verified_by       uuid references auth.users(id),
  verified_at       timestamptz,
  created_at        timestamptz not null default now()
);

-- ---------- Abbonamenti (scritti SOLO dal server / webhook Stripe) ----------
create table subscriptions (
  business_id            uuid primary key references businesses(user_id) on delete cascade,
  trial_started_at       timestamptz not null default now(),
  paid_until             timestamptz,
  canceled               boolean not null default false,
  stripe_customer_id     text unique,
  stripe_subscription_id text unique,
  updated_at             timestamptz not null default now()
);

-- ---------- Sondaggi aziendali ----------
create table business_polls (
  id              uuid primary key default gen_random_uuid(),
  business_id     uuid not null references businesses(user_id) on delete cascade,
  type            poll_type not null,
  text            text not null,
  option_a        text not null,
  option_b        text not null,
  caption_a       text,
  caption_b       text,
  image_a_path    text,
  image_b_path    text,
  category_id     text not null references categories(id),
  target_age_band age_band,
  preferred_day   date not null,
  status          proposal_status not null default 'in_revisione',
  reviewer_note   text,
  question_id     uuid references questions(id),
  created_at      timestamptz not null default now(),
  check (type <> 'prodotto' or (image_a_path is not null and image_b_path is not null))
);
create index business_polls_business_idx on business_polls (business_id, created_at desc);

-- ---------- Origine delle domande pubblicate ----------
alter table questions
  add column origin         question_origin not null default 'redazione',
  add column proposer_level text,
  add column business_id    uuid references businesses(user_id);

-- =====================================================================
-- FUNZIONI
-- =====================================================================

create or replace function is_business() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and account_type = 'azienda');
$$;

-- L'azienda può pubblicare? Verificata + (prova in corso o periodo pagato).
create or replace function business_can_publish(p_uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from businesses b
    join subscriptions s on s.business_id = b.user_id
    cross join app_settings st
    where b.user_id = p_uid
      and b.verification = 'verificata'
      and (s.paid_until > now() or s.trial_started_at + make_interval(days => st.business_trial_days) > now())
  );
$$;

-- Registrazione azienda: P.IVA valida, stato "in verifica", prova gratuita avviata.
create or replace function register_business(
  p_company text, p_vat text, p_sector text, p_city text, p_email text,
  p_website text, p_contact text, p_color text
) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_vat text := regexp_replace(upper(coalesce(p_vat, '')), '^IT|\s', '', 'g');
begin
  if auth.uid() is null then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  if not is_valid_it_vat(v_vat) then raise exception 'VALIDATION' using errcode = 'P0001'; end if;
  if exists (select 1 from businesses where user_id = auth.uid()) then raise exception 'VALIDATION' using errcode = 'P0001'; end if;
  insert into profiles (id, adult_confirmed) values (auth.uid(), true) on conflict (id) do nothing;
  insert into businesses (user_id, company_name, vat_number, sector, city, email, website, contact_name, brand_color)
  values (auth.uid(), btrim(p_company), v_vat, p_sector, btrim(p_city), lower(btrim(p_email)), nullif(btrim(p_website), ''), btrim(p_contact), coalesce(p_color, '#17212B'));
  insert into subscriptions (business_id) values (auth.uid());
  update profiles set account_type = 'azienda' where id = auth.uid();
end;
$$;

-- Sondaggi ancora disponibili oggi (giornata italiana).
create or replace function business_remaining_polls() returns int
language plpgsql stable security definer set search_path = public as $$
declare v_used int; v_max int;
begin
  if not business_can_publish(auth.uid()) then return 0; end if;
  select business_polls_per_day into v_max from app_settings;
  select count(*) into v_used from business_polls
   where business_id = auth.uid() and (created_at at time zone 'Europe/Rome')::date = rome_today();
  return greatest(0, v_max - v_used);
end;
$$;

create or replace function submit_business_poll(
  p_type poll_type, p_text text, p_a text, p_b text, p_caption_a text, p_caption_b text,
  p_image_a text, p_image_b text, p_category text, p_target age_band, p_day date
) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; v_max int;
begin
  if not business_can_publish(auth.uid()) then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  if business_remaining_polls() <= 0 then raise exception 'QUOTA_EXCEEDED' using errcode = 'P0001'; end if;
  select max_question_length into v_max from app_settings;
  p_text := btrim(p_text); p_a := btrim(p_a); p_b := btrim(p_b);
  if char_length(p_text) < 10 or char_length(p_text) > v_max or right(p_text, 1) <> '?'
     or char_length(p_a) not between 1 and 40 or char_length(p_b) not between 1 and 40 or lower(p_a) = lower(p_b)
     or p_day <= rome_today()
     or (p_type = 'prodotto' and (p_image_a is null or p_image_b is null)) then
    raise exception 'VALIDATION' using errcode = 'P0001';
  end if;
  insert into business_polls (business_id, type, text, option_a, option_b, caption_a, caption_b, image_a_path, image_b_path, category_id, target_age_band, preferred_day)
  values (auth.uid(), p_type, p_text, p_a, p_b, nullif(p_caption_a, ''), nullif(p_caption_b, ''), p_image_a, p_image_b, p_category, p_target, p_day)
  returning id into v_id;
  return v_id;
end;
$$;

-- Verifica dell'azienda (solo admin, con traccia nel log).
create or replace function admin_set_business_verification(p_uid uuid, p_status verification_status, p_note text default null)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  update businesses set verification = p_status, verification_note = p_note,
         verified_by = auth.uid(), verified_at = now() where user_id = p_uid;
  insert into admin_audit_log (admin_id, action, entity, entity_id, details)
  values (auth.uid(), 'set_verification', 'business', p_uid::text, jsonb_build_object('status', p_status, 'note', p_note));
end;
$$;

-- Le aziende non votano.
create or replace function cast_vote(p_question_id uuid, p_option_id uuid)
returns table (vote_id bigint, already_voted boolean)
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_q questions%rowtype;
  v_profile profiles%rowtype;
  v_id bigint;
begin
  if v_uid is null then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;

  select * into v_profile from profiles where id = v_uid;
  if v_profile.is_suspended then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  -- Le aziende non votano: i risultati devono rappresentare i cittadini.
  if v_profile.account_type = 'azienda' then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;

  select * into v_q from questions where id = p_question_id and status = 'pubblicata';
  if not found then raise exception 'QUESTION_NOT_FOUND' using errcode = 'P0001'; end if;
  if now() < v_q.publish_at or now() >= v_q.closes_at then raise exception 'QUESTION_CLOSED' using errcode = 'P0001'; end if;
  if not exists (select 1 from question_options where id = p_option_id and question_id = p_question_id) then
    raise exception 'INVALID_OPTION' using errcode = 'P0001';
  end if;

  insert into votes (question_id, option_id, user_id, region_code, age_band)
  values (p_question_id, p_option_id, v_uid, v_profile.region_code, v_profile.age_band)
  on conflict (question_id, user_id) do nothing
  returning id into v_id;

  if v_id is null then
    return query select null::bigint, true;
    return;
  end if;

  insert into participation_days (user_id, day_key) values (v_uid, rome_today())
  on conflict do nothing;

  return query select v_id, false;
end;
$$;

-- I risultati sono visibili alle aziende anche a votazione aperta.
create or replace function get_results(p_question_id uuid)
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_q questions%rowtype;
  v_min int;
  v_res jsonb;
begin
  select * into v_q from questions where id = p_question_id and status in ('pubblicata', 'archiviata');
  if not found then raise exception 'QUESTION_NOT_FOUND' using errcode = 'P0001'; end if;
  if now() < v_q.closes_at
     and not exists (select 1 from votes where question_id = p_question_id and user_id = auth.uid())
     and not is_admin()
     and not exists (select 1 from profiles where id = auth.uid() and account_type = 'azienda') then
    raise exception 'NOT_ALLOWED' using errcode = 'P0001';
  end if;
  select min_group_size into v_min from app_settings;

  with v as (
    select v.*, o.position from votes v join question_options o on o.id = v.option_id
    where v.question_id = p_question_id
  ),
  g_region as (
    select region_code k, count(*) filter (where position = 1) a, count(*) filter (where position = 2) b
    from v where region_code is not null group by region_code
  ),
  g_age as (
    select age_band::text k, count(*) filter (where position = 1) a, count(*) filter (where position = 2) b
    from v where age_band is not null group by age_band
  )
  select jsonb_build_object(
    'total',  (select count(*) from v),
    'counts', jsonb_build_array((select count(*) from v where position = 1), (select count(*) from v where position = 2)),
    'byRegion', coalesce((select jsonb_agg(jsonb_build_object('key', k, 'visible', a + b >= v_min,
                  'counts', case when a + b >= v_min then jsonb_build_array(a, b) else '[0,0]'::jsonb end)) from g_region), '[]'),
    'byAgeBand', coalesce((select jsonb_agg(jsonb_build_object('key', k, 'visible', a + b >= v_min,
                  'counts', case when a + b >= v_min then jsonb_build_array(a, b) else '[0,0]'::jsonb end)) from g_age), '[]')
  ) into v_res;
  return v_res;
end;
$$;

-- Livello: le aziende hanno sempre il livello massimo.
create or replace function my_level() returns table (level int, days int)
language sql stable security definer set search_path = public as $$
  select case when is_business() then 4 else level_for_days(count(*)::int) end, count(*)::int
  from participation_days where user_id = auth.uid();
$$;


-- =====================================================================
-- RLS
-- =====================================================================
alter table businesses     enable row level security;
alter table subscriptions  enable row level security;
alter table business_polls enable row level security;

create policy businesses_owner_read on businesses for select using (user_id = auth.uid() or is_admin());
-- Dati modificabili dall'azienda (non lo stato di verifica: colonne revocate sotto).
create policy businesses_owner_update on businesses for update using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Solo questi campi sono modificabili dall'azienda. Ragione sociale e P.IVA richiedono una nuova verifica;
-- stato di verifica ed esito VIES li scrivono solo admin e server.
revoke update on businesses from authenticated, anon;
grant update (city, email, website, contact_name, brand_color, logo_path) on businesses to authenticated;
revoke all on subscriptions from authenticated, anon;
grant select on subscriptions to authenticated;
revoke insert, update, delete on business_polls from authenticated, anon;

create policy subscriptions_owner_read on subscriptions for select using (business_id = auth.uid() or is_admin());
-- Nessuna policy di scrittura: solo la service_role (webhook Stripe) aggiorna gli abbonamenti.

create policy business_polls_owner_read on business_polls for select using (business_id = auth.uid() or is_admin());
create policy business_polls_admin on business_polls for update using (is_admin()) with check (is_admin());

revoke all on function register_business(text, text, text, text, text, text, text, text), business_remaining_polls(),
  submit_business_poll(poll_type, text, text, text, text, text, text, text, text, age_band, date),
  admin_set_business_verification(uuid, verification_status, text), business_can_publish(uuid) from public;
grant execute on function register_business(text, text, text, text, text, text, text, text), business_remaining_polls(),
  submit_business_poll(poll_type, text, text, text, text, text, text, text, text, age_band, date),
  admin_set_business_verification(uuid, verification_status, text) to authenticated;
