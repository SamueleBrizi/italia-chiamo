-- =====================================================================
-- ITALIA CHIAMÒ — Schema database (preparato in Fase 1, attivato in Fase 2)
-- Supabase / PostgreSQL. Sicurezza: Row Level Security su tutte le tabelle,
-- scritture sensibili solo tramite funzioni SECURITY DEFINER.
-- Gli ospiti usano l'accesso anonimo di Supabase: ogni dispositivo ha un
-- auth.uid() reale; collegando poi un'email lo stesso uid conserva il livello.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Enumerazioni ----------
create type question_kind   as enum ('standard', 'generazioni', 'sponsorizzata');
create type question_status as enum ('bozza', 'programmata', 'pubblicata', 'archiviata');
create type proposal_status as enum ('inviata', 'in_revisione', 'approvata', 'programmata', 'pubblicata', 'rifiutata');
create type age_band        as enum ('18-29', '30-44', '45-59', '60+');

-- ---------- Impostazioni modificabili dall'admin ----------
create table app_settings (
  id                   boolean primary key default true check (id), -- riga unica
  questions_per_day    int  not null default 1 check (questions_per_day between 1 and 5),
  max_question_length  int  not null default 120 check (max_question_length between 40 and 300),
  min_group_size       int  not null default 30 check (min_group_size >= 5),
  updated_at           timestamptz not null default now()
);
insert into app_settings default values;

-- ---------- Amministratori (separati dai profili: nessun utente può promuoversi) ----------
create table admin_users (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admin_users where user_id = auth.uid());
$$;

-- ---------- Profili (dati minimi, tutti facoltativi) ----------
create table profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  region_code     text check (region_code in ('ABR','BAS','CAL','CAM','EMR','FVG','LAZ','LIG','LOM','MAR','MOL','PIE','PUG','SAR','SIC','TOS','TAA','UMB','VDA','VEN')),
  age_band        age_band,
  adult_confirmed boolean not null default false,
  is_suspended    boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- ---------- Categorie ----------
create table categories (
  id       text primary key,
  label    text not null,
  color    text not null default '#086B4C',
  position int  not null default 0
);

-- ---------- Sponsor (modulo futuro) ----------
create table sponsors (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  is_fictional  boolean not null default true,
  contact_email text,
  created_at    timestamptz not null default now()
);

-- ---------- Domande ----------
create table questions (
  id              uuid primary key default gen_random_uuid(), -- identificativo stabile
  text            text not null check (char_length(text) between 10 and 300),
  category_id     text not null references categories(id),
  kind            question_kind not null default 'standard',
  status          question_status not null default 'bozza',
  day_key         date not null,                -- giorno editoriale (Europe/Rome)
  slot            int  not null default 1 check (slot between 1 and 5),
  publish_at      timestamptz not null,         -- quando diventa visibile
  closes_at       timestamptz not null,         -- quando si chiude il voto
  from_age_band   age_band,
  to_age_band     age_band,
  sponsor_id      uuid references sponsors(id),
  source_proposal uuid,
  is_demo         boolean not null default false,
  created_by      uuid references auth.users(id),
  created_at      timestamptz not null default now(),
  unique (day_key, slot),
  check (closes_at > publish_at),
  check ((kind = 'sponsorizzata') = (sponsor_id is not null))
);
create index questions_publish_idx on questions (publish_at desc);

-- Esattamente due opzioni per domanda (posizioni 1 e 2).
create table question_options (
  id          uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  position    smallint not null check (position in (1, 2)),
  label       text not null check (char_length(label) between 1 and 60),
  image_url   text,
  unique (question_id, position)
);

-- ---------- Voti ----------
-- Un voto per persona per domanda: vincolo UNIQUE + inserimento atomico.
-- Regione e fascia d'età sono COPIATE al momento del voto (le statistiche
-- restano stabili anche se l'utente modifica il profilo).
create table votes (
  id          bigint generated always as identity primary key,
  question_id uuid not null references questions(id) on delete cascade,
  option_id   uuid not null references question_options(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  region_code text,
  age_band    age_band,
  created_at  timestamptz not null default now(),
  unique (question_id, user_id)
);
create index votes_question_idx on votes (question_id);

-- ---------- Giornate di partecipazione (base dei livelli) ----------
create table participation_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  day_key date not null,
  primary key (user_id, day_key)
);

-- ---------- Proposte ----------
create table proposals (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  text            text not null,
  option_a        text not null,
  option_b        text not null,
  category_id     text not null references categories(id),
  target_age_band age_band,
  status          proposal_status not null default 'inviata',
  reviewer_note   text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index proposals_user_idx on proposals (user_id, created_at desc);
alter table questions add constraint questions_source_proposal_fk foreign key (source_proposal) references proposals(id);

-- ---------- Segnalazioni e log amministrativi ----------
create table reports (
  id          bigint generated always as identity primary key,
  reporter_id uuid references auth.users(id) on delete set null,
  target_type text not null check (target_type in ('proposal', 'user', 'question')),
  target_id   text not null,
  reason      text not null check (char_length(reason) <= 500),
  resolved    boolean not null default false,
  created_at  timestamptz not null default now()
);

create table admin_audit_log (
  id         bigint generated always as identity primary key,
  admin_id   uuid not null references auth.users(id),
  action     text not null,
  entity     text not null,
  entity_id  text,
  details    jsonb,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- FUNZIONI APPLICATIVE
-- =====================================================================

create or replace function rome_today() returns date
language sql stable as $$ select (now() at time zone 'Europe/Rome')::date $$;

-- Livello calcolato SEMPRE dal server a partire dalle giornate.
create or replace function level_for_days(p_days int) returns int
language sql immutable as $$
  select case when p_days >= 90 then 4 when p_days >= 30 then 3 when p_days >= 7 then 2 else 1 end
$$;

create or replace function my_level() returns table (level int, days int)
language sql stable security definer set search_path = public as $$
  select level_for_days(count(*)::int), count(*)::int
  from participation_days where user_id = auth.uid();
$$;

-- Voto atomico: verifica domanda aperta, opzione valida, utente non sospeso;
-- registra voto e giornata di partecipazione nella stessa transazione.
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

-- Risultati aggregati: per domande aperte solo a chi ha votato;
-- i gruppi sotto la soglia minima tornano senza numeri.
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
     and not is_admin() then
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

-- Proposte residue nel periodo, in base al livello.
create or replace function remaining_proposals() returns int
language plpgsql stable security definer set search_path = public as $$
declare
  v_level int;
  v_used int;
begin
  select level into v_level from my_level();
  if v_level = 1 then return 0; end if;
  select count(*) into v_used from proposals
   where user_id = auth.uid()
     and (created_at at time zone 'Europe/Rome')::date >= case when v_level = 4 then rome_today() else rome_today() - 6 end;
  return greatest(0, (case v_level when 2 then 1 when 3 then 3 else 1 end) - v_used);
end;
$$;

create or replace function submit_proposal(p_text text, p_a text, p_b text, p_category text, p_target age_band default null)
returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v_max int;
  v_id uuid;
begin
  if auth.uid() is null then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  if exists (select 1 from profiles where id = auth.uid() and is_suspended) then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  select max_question_length into v_max from app_settings;
  p_text := btrim(p_text); p_a := btrim(p_a); p_b := btrim(p_b);
  if char_length(p_text) < 10 or char_length(p_text) > v_max or right(p_text, 1) <> '?'
     or char_length(p_a) not between 1 and 40 or char_length(p_b) not between 1 and 40
     or lower(p_a) = lower(p_b) then
    raise exception 'VALIDATION' using errcode = 'P0001';
  end if;
  if remaining_proposals() <= 0 then raise exception 'QUOTA_EXCEEDED' using errcode = 'P0001'; end if;
  insert into proposals (user_id, text, option_a, option_b, category_id, target_age_band)
  values (auth.uid(), p_text, p_a, p_b, p_category, p_target) returning id into v_id;
  return v_id;
end;
$$;

-- Moderazione (solo admin) con traccia nel log.
create or replace function admin_set_proposal_status(p_id uuid, p_status proposal_status, p_note text default null)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  update proposals set status = p_status, reviewer_note = p_note, updated_at = now() where id = p_id;
  insert into admin_audit_log (admin_id, action, entity, entity_id, details)
  values (auth.uid(), 'set_status', 'proposal', p_id::text, jsonb_build_object('status', p_status, 'note', p_note));
end;
$$;

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table app_settings       enable row level security;
alter table admin_users        enable row level security;
alter table profiles           enable row level security;
alter table categories         enable row level security;
alter table sponsors           enable row level security;
alter table questions          enable row level security;
alter table question_options   enable row level security;
alter table votes              enable row level security;
alter table participation_days enable row level security;
alter table proposals          enable row level security;
alter table reports            enable row level security;
alter table admin_audit_log    enable row level security;

-- Lettura pubblica solo di ciò che è pubblicato.
create policy settings_read   on app_settings for select using (true);
create policy settings_admin  on app_settings for update using (is_admin());
create policy categories_read on categories for select using (true);
create policy categories_admin on categories for all using (is_admin()) with check (is_admin());
create policy sponsors_read   on sponsors for select using (true);
create policy sponsors_admin  on sponsors for all using (is_admin()) with check (is_admin());

create policy questions_read on questions for select
  using ((status in ('pubblicata', 'archiviata') and publish_at <= now()) or is_admin());
create policy questions_admin on questions for all using (is_admin()) with check (is_admin());

create policy options_read on question_options for select
  using (exists (select 1 from questions q where q.id = question_id
                 and ((q.status in ('pubblicata','archiviata') and q.publish_at <= now()) or is_admin())));
create policy options_admin on question_options for all using (is_admin()) with check (is_admin());

-- Profilo: ognuno vede e modifica solo il proprio; i campi sensibili non sono aggiornabili dal client.
create policy profiles_self_read   on profiles for select using (id = auth.uid() or is_admin());
create policy profiles_self_insert on profiles for insert with check (id = auth.uid() and is_suspended = false);
create policy profiles_self_update on profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- ATTENZIONE: su Supabase i ruoli hanno UPDATE su tutta la tabella; revocare una sola colonna
-- non basta. Si revoca tutto e si concedono solo le colonne modificabili dall'utente.
revoke update on profiles from authenticated, anon;
grant update (region_code, age_band, adult_confirmed, updated_at) on profiles to authenticated;

-- Voti: lettura solo del proprio voto; scrittura SOLO via cast_vote().
create policy votes_self_read on votes for select using (user_id = auth.uid());
create policy days_self_read  on participation_days for select using (user_id = auth.uid());

-- Proposte: l'autore vede le proprie; scrittura solo via submit_proposal().
create policy proposals_self_read on proposals for select using (user_id = auth.uid() or is_admin());

create policy reports_insert on reports for insert with check (reporter_id = auth.uid());
create policy reports_admin  on reports for select using (is_admin());
create policy audit_admin    on admin_audit_log for select using (is_admin());
create policy admins_admin   on admin_users for select using (is_admin());

-- Permessi d'esecuzione: le funzioni sono l'unica porta per le scritture sensibili.
revoke all on function cast_vote(uuid, uuid), get_results(uuid), submit_proposal(text, text, text, text, age_band),
  remaining_proposals(), my_level(), admin_set_proposal_status(uuid, proposal_status, text) from public;
grant execute on function cast_vote(uuid, uuid), get_results(uuid), submit_proposal(text, text, text, text, age_band),
  remaining_proposals(), my_level(), admin_set_proposal_status(uuid, proposal_status, text) to authenticated;

-- Categorie iniziali
insert into categories (id, label, color, position) values
  ('vita', 'Stile di vita', '#086B4C', 1), ('cibo', 'Cibo e tavola', '#B4532A', 2),
  ('lavoro', 'Lavoro', '#2F5D8A', 3), ('tempo-libero', 'Tempo libero', '#7A4E9C', 4),
  ('societa', 'Società', '#8A6A14', 5), ('tecnologia', 'Tecnologia', '#26707A', 6),
  ('viaggi', 'Viaggi', '#A23B4A', 7);
