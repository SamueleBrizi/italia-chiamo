-- Test: profilo automatico, cancellazione account con voti che restano anonimi.
\set ON_ERROR_STOP on
insert into auth.users values ('00000000-0000-0000-0000-0000000000d1');
do $$ begin if not exists (select 1 from profiles where id = '00000000-0000-0000-0000-0000000000d1') then raise exception 'FAIL profilo automatico'; end if; end $$;

select set_config('test.uid', '00000000-0000-0000-0000-0000000000d1', false);
insert into questions (id, text, category_id, status, day_key, slot, publish_at, closes_at)
values ('77777777-7777-7777-7777-777777777777', 'Cinema o divano stasera?', 'tempo-libero', 'pubblicata', rome_today(), 4, now() - interval '1 hour', now() + interval '1 day');
insert into question_options (id, question_id, position, label) values
 ('88888888-8888-8888-8888-888888888881', '77777777-7777-7777-7777-777777777777', 1, 'Cinema'),
 ('88888888-8888-8888-8888-888888888882', '77777777-7777-7777-7777-777777777777', 2, 'Divano');
select * from cast_vote('77777777-7777-7777-7777-777777777777', '88888888-8888-8888-8888-888888888881');

select delete_my_account();
do $$ begin
  if exists (select 1 from auth.users where id = '00000000-0000-0000-0000-0000000000d1') then raise exception 'FAIL utente non cancellato'; end if;
  if exists (select 1 from profiles where id = '00000000-0000-0000-0000-0000000000d1') then raise exception 'FAIL profilo rimasto'; end if;
  if (select count(*) from votes where question_id = '77777777-7777-7777-7777-777777777777' and user_id is null) <> 1 then raise exception 'FAIL voto non anonimizzato'; end if;
end $$;

-- senza accesso non si cancella niente
select set_config('test.uid', '', false);
do $$ begin perform delete_my_account(); raise exception 'FAIL anonimo';
exception when others then if sqlerrm <> 'NOT_ALLOWED' then raise; end if; end $$;

select 'TEST ACCESSO SUPERATI' as esito;
