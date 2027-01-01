# Registro delle funzionalità

Legenda: ✅ fatto e verificato · 🟡 preparato (pronto per la fase successiva) · ⬜ da fare

## Fase 1 — Fondamenta e design (questa consegna)

| Funzionalità | Stato | Verifica |
|---|---|---|
| Struttura modulare React + TS + Vite | ✅ | `npm run typecheck`, `npm run build` |
| Design system (colori, tipografia, componenti, movimento ridotto) | ✅ | screenshot mobile 390px |
| PWA: manifest, icone, service worker, uso offline del guscio | ✅ | build; SW attivo solo su HTTPS |
| Schermata di benvenuto con conferma maggiore età | ✅ | test manuale |
| Home: data italiana, avanzamento, stato domanda, categorie, livello, rubrica | ✅ | test manuale |
| Domanda: due risposte grandi, conferma, voto non modificabile, "Salta" | ✅ | test automatico doppio voto |
| Risultati: nazionale, grafico, generazioni, regioni, soglia minima, condivisione | ✅ | test automatico soglia |
| Archivio con filtri (categorie, generazioni, sponsorizzate) e "Mostra altre" | ✅ | test manuale |
| Livelli 1–4 con progresso e privilegi | ✅ | test unitari soglie 0/7/30/90 |
| Proponi: blocco per livello, modulo validato, quote, stati delle proposte | ✅ | test automatico quote |
| Profilo: regione e fascia d'età facoltative, privacy, strumenti demo | ✅ | test manuale |
| Cambio di giornata a mezzanotte (Europe/Rome) | ✅ | test unitari fuso orario |
| Stato offline | ✅ | banner e blocco del voto offline |
| Nessun overflow orizzontale | ✅ | verificato su tutte le schermate a 390px |
| Dati dimostrativi sempre etichettati | ✅ | badge su home, risultati, benvenuto |
| Schema database Supabase con RLS e funzioni server | 🟡 | `supabase/tests/01_flow_test.sql` superato su PostgreSQL 16 |

## Fase 1.1 — Allineamento al progetto grafico (10 schermate)

| Schermata | Stato |
|---|---|
| 1. Benvenuto con paesaggio, logo tricolore, Accedi/Registrati (+ ospite) | ✅ |
| 2. Home: 5 domande del giorno in elenco numerato con immagini | ✅ |
| 3. Domanda con due risposte illustrate e "Conferma la tua risposta" | ✅ |
| 4. Risultati con schede Italia / Generazioni / Regioni | ✅ |
| 5. Il tuo livello: medaglia, giorni, risposte, prossimo livello, privilegio | ✅ |
| 6. Proponi: disponibilità, domanda con contatore, destinatari | ✅ |
| 7. Rubrica «Le Generazioni si chiamano» | ✅ |
| 8. Domanda sponsorizzata (sempre etichettata "Pubblicità") | ✅ |
| 9. Confronto prodotti con confezioni A/B | ✅ |
| 10. Risultati per il brand con insight calcolati dai voti | ✅ |

Differenze volute rispetto al mockup: marchi di fantasia al posto di marchi reali; etichetta "Pubblicità"
sempre visibile; illustrazioni SVG originali al posto delle foto (sostituibili con foto vere);
negli insight brand solo frasi calcolate dai numeri, nessuna affermazione inventata.

## Fase 1.2 — Account aziendali ed etichette di origine

| Funzionalità | Stato | Verifica |
|---|---|---|
| Scelta Cittadino / Azienda alla registrazione | ✅ | test manuale |
| Registrazione azienda con controllo P.IVA | ✅ | test unitari P.IVA + test SQL |
| Verifica azienda (stato in verifica / verificata / respinta) | ✅ demo · 🟡 VIES + pannello admin in Fase 2 | test demo + SQL |
| Livello massimo per le aziende | ✅ | test |
| 3 sondaggi al giorno, sempre in revisione | ✅ | test demo + SQL |
| Primo mese gratis, poi 20 €/mese | ✅ logica · 🟡 pagamento Stripe in Fase 2 | test abbonamento |
| Area aziendale, nuovo sondaggio con foto e anteprima, report, CSV | ✅ | test + screenshot |
| Le aziende non votano ma vedono i risultati | ✅ | test demo + SQL |
| Etichette: «Proposta da un cittadino» / «Sondaggio aziendale · Pubblicità» | ✅ | screenshot |
| Proposte visibili solo all'autore fino alla pubblicazione | ✅ | test demo |
| Correzione sicurezza: permessi di colonna su Supabase (revoca a livello di tabella) | ✅ | test SQL con ruolo `authenticated` |

Dettagli in `docs/AZIENDE.md`.

## Versione 1.1 — Piano di lancio concordato con Sandrex (27/12/2026)

Salvataggio d'emergenza della versione precedente: ramo `salvataggio-emergenza` su GitHub.

| Funzionalità | Stato | Verifica |
|---|---|---|
| Una domanda al giorno, 36 in rotazione (`src/data/demo/seed/dailyPool.ts`) | ✅ | test |
| Sondaggi aziendali in una sezione separata, sempre «Pubblicità» | ✅ | test + screenshot |
| Serie di giorni, punti e badge (`src/domain/gamification.ts`) | ✅ | 6 test |
| Confronto «tua regione / tua generazione vs Italia» | ✅ | test + screenshot |
| Condivisione WhatsApp con testo pronto (nessun dato personale) | ✅ | test |
| Area proprietario: metriche, approvazioni, azzeramento voti demo | ✅ demo · SQL pronto | test demo + test SQL |
| Privacy e termini in italiano semplice (da completare: titolare ed email) | ✅ | screenshot |
| Anteprime social (Open Graph) e immagine 1200×630 | ✅ | — |
| SQL 0003: condivisioni, metriche, azzeramento voti demo | ✅ | `supabase/tests/03_launch_test.sql` |
| Correzione: «indietro» fino alla prima pagina non bloccava più la schermata | ✅ | test manuale |

## Versione 1.2 — Accesso e registrazione (01/01/2027)

| Funzionalità | Stato | Verifica |
|---|---|---|
| Registrazione cittadino: nome facoltativo, email, password, 18+, privacy e termini | ✅ | test + screenshot |
| Accesso, uscita, «Entra come …» nella schermata iniziale | ✅ | test + screenshot |
| Password dimenticata (in prova: nuova password subito; con Supabase: email con link) | ✅ | test |
| Blocco dopo 5 password sbagliate (1 minuto) | ✅ | test |
| I voti e i progressi da ospite passano all'account alla registrazione | ✅ | test |
| Ogni account ha i suoi voti e progressi sullo stesso telefono | ✅ | test |
| Elimina account (i voti restano solo come numeri anonimi) | ✅ | test + test SQL |
| Registrazione azienda con password di accesso | ✅ | test manuale |
| Accesso reale via Supabase (`src/auth/supabaseAuth.ts`) | 🟡 pronto, si attiva con le chiavi | tipi controllati |
| SQL 0004: profilo automatico, cancellazione account | ✅ | `supabase/tests/04_auth_test.sql` |

## Fase 2 — MVP funzionante
- ⬜ `SupabaseRepository` (voto reale, sessioni anonime, accesso email con link magico)
- ⬜ Pubblicazione programmata (job pianificato che passa `programmata → pubblicata`)
- ⬜ Pannello amministratore essenziale (app separata, protetta da `is_admin()`)
- ⬜ CAPTCHA e limiti di frequenza
- ⬜ Test end-to-end del flusso completo

## Fase 3 — Community e generazioni
- 🟡 Profili, regioni, fasce d'età, livelli, proposte (interfaccia pronta, manca il backend)
- ⬜ Moderazione dal pannello admin, segnalazioni

## Fase 4 — Espansione
- 🟡 3/5 domande al giorno (interfaccia a carosello già pronta)
- ⬜ Notifiche facoltative, statistiche avanzate, campagne sponsorizzate, report brand
