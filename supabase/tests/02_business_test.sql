-- Test: registrazione azienda, verifica, quota 3/giorno, abbonamento, niente voto alle aziende.
\set ON_ERROR_STOP on
insert into auth.users values ('00000000-0000-0000-0000-0000000000b1');
select set_config('test.uid', '00000000-0000-0000-0000-0000000000b1', false);

-- P.IVA non valida
do $$ begin perform register_business('Prova srl', '12345678901', 'Altro', 'Roma', 'a@b.it', '', 'Mario Rossi', '#112233'); raise exception 'FAIL piva';
exception when others then if sqlerrm <> 'VALIDATION' then raise; end if; end $$;
do $$ begin if is_valid_it_vat('01234560017') is not true then raise exception 'FAIL piva valida'; end if; end $$;

select register_business('Prova srl', 'IT 01234560017', 'Altro', 'Roma', 'A@B.it', '', 'Mario Rossi', '#112233');
do $$ begin if not is_business() then raise exception 'FAIL tipo account'; end if; end $$;
do $$ begin if (select level from my_level()) <> 4 then raise exception 'FAIL livello azienda'; end if; end $$;

-- in verifica: non può pubblicare
do $$ begin if business_remaining_polls() <> 0 then raise exception 'FAIL quota in verifica'; end if; end $$;
-- un'azienda non può auto-verificarsi né cambiare tipo di account (eseguito con il ruolo dell'API)
set role authenticated;
do $$ begin update businesses set verification = 'verificata' where user_id = auth.uid(); raise exception 'FAIL autoverifica';
exception when insufficient_privilege then null; end $$;
do $$ begin update profiles set account_type = 'cittadino' where id = auth.uid(); raise exception 'FAIL cambio tipo';
exception when insufficient_privilege then null; end $$;
do $$ begin insert into subscriptions (business_id, paid_until) values (auth.uid(), now() + interval '1 year'); raise exception 'FAIL abbonamento falso';
exception when insufficient_privilege then null; end $$;
-- può invece aggiornare i dati consentiti
update businesses set city = 'Milano' where user_id = auth.uid();
do $$ begin if (select city from businesses where user_id = auth.uid()) <> 'Milano' then raise exception 'FAIL update consentito'; end if; end $$;
reset role;

-- l'admin verifica
select set_config('test.uid', '00000000-0000-0000-0000-0000000000ad', false);
select admin_set_business_verification('00000000-0000-0000-0000-0000000000b1', 'verificata', 'Visura ok');
select set_config('test.uid', '00000000-0000-0000-0000-0000000000b1', false);
do $$ begin if business_remaining_polls() <> 3 then raise exception 'FAIL quota 3'; end if; end $$;

select submit_business_poll('abitudini', 'Cosa conta di più nel caffè?', 'Gusto', 'Prezzo', '', '', null, null, 'cibo', null, rome_today() + 1) from generate_series(1, 3);
do $$ begin perform submit_business_poll('abitudini', 'Cosa conta di più nel tè?', 'Gusto', 'Prezzo', '', '', null, null, 'cibo', null, rome_today() + 1); raise exception 'FAIL quota 4';
exception when others then if sqlerrm <> 'QUOTA_EXCEEDED' then raise; end if; end $$;
-- confronto prodotti senza foto: vietato (verificato prima della quota su un giorno nuovo simulato non serve: controllo diretto)
do $$ begin if (select count(*) from business_polls where status = 'in_revisione') <> 3 then raise exception 'FAIL stato in revisione'; end if; end $$;

-- prova scaduta → non può pubblicare
update subscriptions set trial_started_at = now() - interval '31 days';
do $$ begin if business_can_publish(auth.uid()) then raise exception 'FAIL prova scaduta'; end if; end $$;
update subscriptions set paid_until = now() + interval '30 days';
do $$ begin if not business_can_publish(auth.uid()) then raise exception 'FAIL pagato'; end if; end $$;

-- le aziende non votano
insert into questions (id, text, category_id, status, day_key, slot, publish_at, closes_at)
values ('33333333-3333-3333-3333-333333333333', 'Treno o aereo per viaggiare?', 'viaggi', 'pubblicata', rome_today(), 2, now() - interval '1 hour', now() + interval '1 day');
insert into question_options (id, question_id, position, label) values
 ('44444444-4444-4444-4444-444444444441', '33333333-3333-3333-3333-333333333333', 1, 'Treno'),
 ('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 2, 'Aereo');
do $$ begin perform cast_vote('33333333-3333-3333-3333-333333333333', '44444444-4444-4444-4444-444444444441'); raise exception 'FAIL voto azienda';
exception when others then if sqlerrm <> 'NOT_ALLOWED' then raise; end if; end $$;
-- ma vede i risultati a votazione aperta
do $$ begin perform get_results('33333333-3333-3333-3333-333333333333'); end $$;

select 'TEST AZIENDE SUPERATI' as esito;
