-- Test del flusso: voto unico, giornate, risultati con soglia, quote proposte, admin.
\set ON_ERROR_STOP on
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b'), ('00000000-0000-0000-0000-0000000000ad');
insert into admin_users values ('00000000-0000-0000-0000-0000000000ad');
insert into profiles (id, region_code, age_band, adult_confirmed) values ('00000000-0000-0000-0000-00000000000a', 'LOM', '30-44', true) on conflict (id) do update set region_code = excluded.region_code, age_band = excluded.age_band, adult_confirmed = excluded.adult_confirmed;

insert into questions (id, text, category_id, status, day_key, publish_at, closes_at)
values ('11111111-1111-1111-1111-111111111111', 'Mare o montagna, quest''estate?', 'viaggi', 'pubblicata', rome_today(), now() - interval '1 hour', now() + interval '1 day');
insert into question_options (id, question_id, position, label) values
 ('22222222-2222-2222-2222-222222222221', '11111111-1111-1111-1111-111111111111', 1, 'Mare'),
 ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 2, 'Montagna');

select set_config('test.uid', '00000000-0000-0000-0000-00000000000a', false);

-- risultati prima del voto: vietati
do $$ begin perform get_results('11111111-1111-1111-1111-111111111111'); raise exception 'FAIL: risultati visibili prima del voto';
exception when others then if sqlerrm <> 'NOT_ALLOWED' then raise; end if; end $$;

select * from cast_vote('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222221');
-- secondo voto: ignorato
do $$ declare r record; begin
  select * into r from cast_vote('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');
  if not r.already_voted then raise exception 'FAIL: doppio voto accettato'; end if;
end $$;
do $$ begin if (select count(*) from votes) <> 1 then raise exception 'FAIL: voti duplicati'; end if; end $$;
do $$ begin if (select days from my_level()) <> 1 then raise exception 'FAIL: giornata non contata'; end if; end $$;

-- opzione non valida
do $$ begin perform cast_vote('11111111-1111-1111-1111-111111111111', gen_random_uuid()); raise exception 'FAIL';
exception when others then if sqlerrm not in ('INVALID_OPTION') then raise; end if; end $$;

-- risultati: gruppo LOM con 1 voto deve essere nascosto (soglia 30)
select get_results('11111111-1111-1111-1111-111111111111') as risultati;
do $$ declare j jsonb := get_results('11111111-1111-1111-1111-111111111111'); begin
  if (j->>'total')::int <> 1 then raise exception 'FAIL totale'; end if;
  if (j->'byRegion'->0->>'visible')::boolean then raise exception 'FAIL soglia'; end if;
end $$;

-- proposte: livello 1 → quota esaurita
do $$ begin perform submit_proposal('Preferisci il tè o il caffè?', 'Tè', 'Caffè', 'cibo'); raise exception 'FAIL quota';
exception when others then if sqlerrm <> 'QUOTA_EXCEEDED' then raise; end if; end $$;
-- simuliamo 7 giornate → livello 2, 1 proposta
insert into participation_days select '00000000-0000-0000-0000-00000000000a', rome_today() - g from generate_series(1, 6) g;
do $$ begin if (select level from my_level()) <> 2 then raise exception 'FAIL livello'; end if; end $$;
select submit_proposal('Preferisci il tè o il caffè?', 'Tè', 'Caffè', 'cibo');
do $$ begin perform submit_proposal('Preferisci il tè o la tisana?', 'Tè', 'Tisana', 'cibo'); raise exception 'FAIL quota 2';
exception when others then if sqlerrm <> 'QUOTA_EXCEEDED' then raise; end if; end $$;

-- un utente normale non può moderare
do $$ begin perform admin_set_proposal_status((select id from proposals limit 1), 'approvata'); raise exception 'FAIL admin';
exception when others then if sqlerrm <> 'NOT_ALLOWED' then raise; end if; end $$;
-- l'admin sì, con log
select set_config('test.uid', '00000000-0000-0000-0000-0000000000ad', false);
select admin_set_proposal_status((select id from proposals limit 1), 'approvata', 'Ottima');
do $$ begin if (select count(*) from admin_audit_log) <> 1 then raise exception 'FAIL log'; end if; end $$;

-- domanda chiusa
update questions set closes_at = now() - interval '1 second', publish_at = now() - interval '2 days';
select set_config('test.uid', '00000000-0000-0000-0000-00000000000b', false);
do $$ begin perform cast_vote('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222221'); raise exception 'FAIL chiusa';
exception when others then if sqlerrm <> 'QUESTION_CLOSED' then raise; end if; end $$;

select 'TUTTI I TEST SQL SUPERATI' as esito;
