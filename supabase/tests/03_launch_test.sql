-- Test: condivisioni, metriche aggregate, azzeramento dei voti demo.
\set ON_ERROR_STOP on
insert into auth.users values ('00000000-0000-0000-0000-0000000000c1'), ('00000000-0000-0000-0000-0000000000c2');
insert into questions (id, text, category_id, status, day_key, slot, publish_at, closes_at)
values ('55555555-5555-5555-5555-555555555555', 'Colazione dolce o salata?', 'cibo', 'pubblicata', rome_today(), 3, now() - interval '1 hour', now() + interval '1 day');
insert into question_options (id, question_id, position, label) values
 ('66666666-6666-6666-6666-666666666661', '55555555-5555-5555-5555-555555555555', 1, 'Dolce'),
 ('66666666-6666-6666-6666-666666666662', '55555555-5555-5555-5555-555555555555', 2, 'Salata');

-- 1 voto vero (dall'app) + 50 voti demo (script)
select set_config('test.uid', '00000000-0000-0000-0000-0000000000c1', false);
select * from cast_vote('55555555-5555-5555-5555-555555555555', '66666666-6666-6666-6666-666666666661');
select record_share('55555555-5555-5555-5555-555555555555', 'whatsapp');
insert into auth.users select gen_random_uuid() from generate_series(1, 50);
insert into votes (question_id, option_id, user_id, region_code, is_demo)
select '55555555-5555-5555-5555-555555555555', '66666666-6666-6666-6666-666666666662', id, 'LAZ', true
from auth.users where id not in (select user_id from votes) and id::text not like '00000000%' limit 50;

-- un utente non admin non vede le metriche
do $$ begin perform owner_metrics(); raise exception 'FAIL metriche non admin';
exception when others then if sqlerrm <> 'NOT_ALLOWED' then raise; end if; end $$;
-- non può inserire condivisioni a mano
set role authenticated;
do $$ begin insert into share_events (user_id, question_id, channel) values (auth.uid(), '55555555-5555-5555-5555-555555555555', 'altro'); raise exception 'FAIL insert diretto';
exception when insufficient_privilege then null; end $$;
reset role;

select set_config('test.uid', '00000000-0000-0000-0000-0000000000ad', false);
do $$ declare m jsonb := owner_metrics(); begin
  if (m->>'demoVotes')::int <> 50 or not (m->>'isDemo')::boolean then raise exception 'FAIL conteggio demo %', m; end if;
  if (m->>'sharesWhatsapp7d')::int <> 1 then raise exception 'FAIL condivisioni'; end if;
  if jsonb_array_length(m->'votesByDay') <> 7 then raise exception 'FAIL 7 giorni'; end if;
end $$;
select admin_reset_demo_votes() as cancellati;
do $$ declare m jsonb := owner_metrics(); begin
  if (m->>'demoVotes')::int <> 0 or (m->>'isDemo')::boolean then raise exception 'FAIL dopo azzeramento'; end if;
  if (select count(*) from votes where question_id = '55555555-5555-5555-5555-555555555555') <> 1 then raise exception 'FAIL voto vero perso'; end if;
end $$;
do $$ begin if (select count(*) from admin_audit_log where action = 'reset_demo_votes') <> 1 then raise exception 'FAIL log'; end if; end $$;

select 'TEST LANCIO SUPERATI' as esito;
