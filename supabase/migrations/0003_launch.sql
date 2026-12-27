-- =====================================================================
-- ITALIA CHIAMÒ — 0003: preparazione al lancio
-- - Condivisioni (solo il fatto e il canale, mai il destinatario)
-- - Voti dimostrativi marcati e azzerabili in un colpo al lancio pubblico
-- - Metriche aggregate per il proprietario (nessun dato personale)
-- =====================================================================

-- Voti dimostrativi: inseriti dagli script di prova, mai dall'app.
alter table votes add column is_demo boolean not null default false;
create index votes_demo_idx on votes (is_demo) where is_demo;

create type share_channel as enum ('whatsapp', 'altro');

create table share_events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references questions(id) on delete cascade,
  channel     share_channel not null,
  created_at  timestamptz not null default now()
);
create index share_events_created_idx on share_events (created_at);

alter table share_events enable row level security;
create policy share_events_self_read on share_events for select using (user_id = auth.uid());
revoke insert, update, delete on share_events from authenticated, anon;

-- Registra una condivisione (massimo 20 al giorno per persona: anti-abuso dei punti).
create or replace function record_share(p_question_id uuid, p_channel share_channel) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  if (select count(*) from share_events where user_id = auth.uid()
        and (created_at at time zone 'Europe/Rome')::date = rome_today()) >= 20 then
    raise exception 'RATE_LIMITED' using errcode = 'P0001';
  end if;
  insert into share_events (user_id, question_id, channel) values (auth.uid(), p_question_id, p_channel);
end;
$$;

-- Azzera i voti dimostrativi (solo admin, con traccia). Restituisce quanti ne ha cancellati.
create or replace function admin_reset_demo_votes() returns int
language plpgsql security definer set search_path = public as $$
declare v_n int;
begin
  if not is_admin() then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  delete from votes where is_demo;
  get diagnostics v_n = row_count;
  insert into admin_audit_log (admin_id, action, entity, details)
  values (auth.uid(), 'reset_demo_votes', 'votes', jsonb_build_object('deleted', v_n));
  return v_n;
end;
$$;

-- Metriche per il proprietario: solo numeri aggregati.
create or replace function owner_metrics() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  v_today date := rome_today();
  v_res jsonb;
begin
  if not is_admin() then raise exception 'NOT_ALLOWED' using errcode = 'P0001'; end if;
  with v as (
    select user_id, region_code, (created_at at time zone 'Europe/Rome')::date as d from votes
  ),
  days as (select generate_series(v_today - 6, v_today, interval '1 day')::date as d),
  y as (select distinct user_id from v where d = v_today - 1),
  w as (select distinct user_id from v where d = v_today - 7)
  select jsonb_build_object(
    'votesByDay', (select jsonb_agg(jsonb_build_object('day', days.d, 'votes', (select count(*) from v where v.d = days.d)) order by days.d) from days),
    'activeToday', (select count(distinct user_id) from v where d = v_today),
    'returnNextDay', coalesce((select round(100.0 * count(*) filter (where exists (select 1 from v where v.user_id = y.user_id and v.d = v_today)) / nullif(count(*), 0)) from y), 0),
    'returnWeek', coalesce((select round(100.0 * count(*) filter (where exists (select 1 from v where v.user_id = w.user_id and v.d > v_today - 7)) / nullif(count(*), 0)) from w), 0),
    'shares7d', (select count(*) from share_events where (created_at at time zone 'Europe/Rome')::date > v_today - 7),
    'sharesWhatsapp7d', (select count(*) from share_events where channel = 'whatsapp' and (created_at at time zone 'Europe/Rome')::date > v_today - 7),
    'topRegions', coalesce((select jsonb_agg(t) from (
        select region_code as label, count(*) as votes from v where d > v_today - 7 and region_code is not null
        group by region_code order by count(*) desc limit 5) t), '[]'::jsonb),
    'demoVotes', (select count(*) from votes where is_demo),
    'isDemo', exists (select 1 from votes where is_demo)
  ) into v_res;
  return v_res;
end;
$$;

revoke all on function record_share(uuid, share_channel), admin_reset_demo_votes(), owner_metrics() from public;
grant execute on function record_share(uuid, share_channel), admin_reset_demo_votes(), owner_metrics() to authenticated;
