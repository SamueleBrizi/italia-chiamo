# Account aziendali — come funzionano

## 1. Cittadino o azienda: la scelta alla registrazione

Dalla schermata iniziale, **Registrati** chiede subito *Cittadino* oppure *Azienda o attività*.
L'azienda compila: ragione sociale, partita IVA, settore, città, referente, email aziendale, sito (facoltativo),
colore del marchio e la dichiarazione di essere autorizzata.

## 2. Come verifichiamo che l'azienda esista davvero

| Passo | Dove | Stato |
|---|---|---|
| Controllo formale della P.IVA (11 cifre, codice ufficio, cifra di controllo) | App (`src/domain/vat.ts`) e database (`is_valid_it_vat`) | ✅ fatto |
| P.IVA attiva nel registro europeo **VIES** e ragione sociale corrispondente | Edge Function Supabase con `service_role` → colonne `vies_*` | Fase 2 |
| Controllo della redazione (visura camerale o documento del legale rappresentante, email sul dominio aziendale) | Pannello admin → `admin_set_business_verification` | Fase 2 |

Finché l'azienda è *in verifica* vede la sua area ma **non può inviare sondaggi**. Il controllo formale da solo
non basta a provare che l'azienda esiste: la verifica è completa solo dopo VIES + redazione.

## 3. Prezzi: primo mese gratis, poi 20 € al mese

- La prova di 30 giorni parte alla registrazione, senza carta.
- Dopo la prova servono un abbonamento attivo (**20 €/mese**) per inviare sondaggi. I report già pubblicati restano consultabili.
- Pagamenti con **Stripe Checkout** (Fase 2): il frontend apre la pagina di pagamento, un **webhook** sul server
  aggiorna la tabella `subscriptions`. Nessun dato di carta passa dall'app e nessuna chiave segreta sta nel frontend.
- Valori modificabili in `src/config/business.ts` e in `app_settings` (`business_trial_days`, `business_price_cents`, `business_polls_per_day`).
- Da decidere con il commercialista: prezzo IVA inclusa o esclusa, fatturazione elettronica (SDI).

## 4. Cosa ottiene un'azienda

- **Livello massimo** di diritto (`BUSINESS_LEVEL` in `src/domain/levels.ts`, `my_level()` nel database).
- **3 sondaggi al giorno**, conteggiati sul giorno italiano e controllati dal server.
- Tre tipi: abitudini, **confronto prodotti con foto**, nuovi servizi.
- **Anteprima dal vivo** di come i cittadini vedranno il sondaggio.
- **Pubblico indicato** (generazione) e **data preferita** di pubblicazione.
- **Report aggregato** (Italia, fasce d'età, regioni, insight calcolati dai voti) ed **esportazione CSV**.
- Nessun dato personale dei cittadini, mai. I gruppi sotto soglia non vengono mostrati né esportati.

Regole che restano valide anche per chi paga:
- ogni sondaggio passa **sempre dalla redazione** (stato iniziale *In revisione*);
- le aziende **non votano** (`BUSINESS_CONFIG.businessCanVote = false`), per non falsare i risultati dei cittadini, ma vedono i risultati;
- nessuna azienda può modificare voti, percentuali o domande già pubblicate.

## 5. Etichette: come si distinguono i contenuti

| Origine | Etichetta | Colore |
|---|---|---|
| Redazione | solo la categoria | verde |
| Proposta di un cittadino | «Proposta da un cittadino · *livello*» (mai il nome) | blu |
| Azienda | fascia «Sondaggio aziendale» + «Pubblicità» + nome + «Azienda verificata» | oro/scuro |

Nell'archivio ci sono i filtri *Proposte dei cittadini* e *Sondaggi aziendali*.

## 6. Le proposte dei cittadini sono visibili?

- Finché non sono pubblicate le vedono **solo l'autore** (con lo stato) e la redazione.
- Dopo la pubblicazione le vedono tutti, con l'etichetta «Proposta da un cittadino».
- Nella versione di prova: Profilo → Strumenti di prova → «Fai avanzare proposte e sondaggi» simula la redazione.

## 7. Dove sta il codice

```
src/config/business.ts                 prezzi, prova, quota, settori
src/domain/vat.ts                      controllo P.IVA
src/domain/accounts.ts                 tipi di account e validazione registrazione
src/domain/billing.ts                  stato abbonamento (prova / attivo / scaduto)
src/domain/businessPolls.ts            tipi e validazione dei sondaggi aziendali
src/domain/reportExport.ts             report CSV
src/data/demo/businessStore.ts         logica demo aziende
src/data/demo/moderation.ts            redazione simulata
src/features/business/
  register/    registrazione e passi di verifica
  dashboard/   area aziendale, abbonamento, elenco sondaggi, strumenti
  newpoll/     nuovo sondaggio, caricamento foto, anteprima
  report/      report aggregato ed esportazione
  billing/     piano e abbonamento
  shared/      stili comuni e badge di verifica
src/features/shared/SponsorBanner.tsx  fascia "Sondaggio aziendale · Pubblicità"
src/features/shared/OriginBadge.tsx    etichetta "Proposta da un cittadino"
supabase/migrations/0002_business.sql  tabelle, funzioni e permessi
supabase/tests/02_business_test.sql    test del database
```

## 8. Prima del lancio (da verificare con un professionista)

- Condizioni d'uso e contratto per le aziende, informativa privacy (GDPR).
- I sondaggi aziendali sono comunicazione commerciale: l'etichetta «Pubblicità» resta obbligatoria.
- Regime IVA del prezzo e fatturazione elettronica.
