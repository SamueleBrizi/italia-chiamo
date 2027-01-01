# ITALIA CHIAMÒ 🇮🇹

> "Ogni giorno, l'Italia risponde." — PWA React + TypeScript + Vite.

**Fase attuale: 1 — Fondamenta e design.** L'app è completa e navigabile, con dati **dimostrativi** chiaramente etichettati.
Nessuna chiamata a servizi di intelligenza artificiale: l'app non consuma crediti di nessun tipo.

## App Android (APK) e aggiornamenti automatici

1. Vai su **Releases** del repository e scarica `ItaliaChiamo.apk` (solo la prima volta). Installalo sul telefono
   (Android chiede di consentire l'installazione da questa fonte).
2. Ogni modifica caricata su GitHub (`main`) viene compilata da GitHub Actions in pochi minuti.
3. L'app **si aggiorna da sola**: all'apertura (o tornando nell'app) scarica la versione nuova e si ricarica,
   senza riscaricare l'APK e senza toccare nulla. Non si ricarica mai mentre la stai usando da tempo: in quel caso
   l'aggiornamento parte la volta successiva (regola in `src/app/updates/autoUpdatePolicy.ts`). Dati, voti e livello restano.
4. Solo se cambia la parte Android (cartella `android/`) va aumentato il numero in `android/shell-version.txt`:
   l'app allora propone di scaricare il nuovo APK (pulsante «Scarica»), che si installa sopra quello vecchio.
   Anche l'icona fa parte dell'APK: per vederla cambiata serve il nuovo APK.

Icona: tricolore con fumetto, generata da `tools/makeAndroidIcons.py` (Android e web).

Come funziona: l'APK contiene l'app web (funziona anche offline) e scarica `version.json` e `web.zip`
dall'ultima Release. Codice: `android/app/src/main/java/it/samuele/italiachiamo/` (Updater, UpdateBridge, MainActivity)
e `src/app/native/` + `src/app/updates/` nella parte web.

La chiave di firma (`android/app/italiachiamo.keystore`) è nel repository per permettere gli aggiornamenti sopra
l'APK esistente; prima di pubblicare sul Play Store va sostituita con una chiave privata.

## Accesso e registrazione

- Codice in `src/auth/` (servizio) e `src/features/auth/` (schermate); stato in `src/state/AuthContext.tsx`.
- **Senza chiavi Supabase** l'app usa la *modalità prova*: gli account sono salvati solo su quel telefono
  (password cifrate con PBKDF2), nessuna email viene inviata.
- **Con le chiavi** (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` nelle variabili di Netlify e nei *secrets* di GitHub)
  si attiva l'accesso reale: email di conferma, password dimenticata via email, accesso da qualsiasi dispositivo.

## Provarla in locale

```bash
npm install
npm run dev        # http://localhost:5173  (apri dal telefono con l'IP del PC: npm run dev -- --host)
npm test           # test di dominio e regole di voto
npm run build      # build di produzione in dist/
npm run preview    # prova la build (PWA installabile)
```

## Pubblicarla su Netlify

1. Carica la cartella su GitHub, poi su Netlify: *Add new site → Import from Git*. Il file `netlify.toml` è già configurato
   (build `npm run build`, cartella `dist`).
2. In alternativa: `npm run build` e trascina la cartella `dist` su https://app.netlify.com/drop.
3. Dal telefono apri il link HTTPS → menu del browser → **Aggiungi a schermata Home**.

## Dove modificare cosa

```
src/
├── config/              ← PARAMETRI: domande al giorno, soglie, categorie, regioni, fasce d'età
│   ├── appConfig.ts
│   ├── categories.ts
│   └── geography.ts
├── domain/              ← REGOLE PURE (testate): livelli, date Europe/Rome, percentuali, validazione proposte
├── data/                ← LIVELLO DATI
│   ├── repository.ts    ← contratto unico usato dalle schermate
│   ├── index.ts         ← sceglie demo o Supabase
│   └── demo/            ← implementazione dimostrativa + domande di esempio (seed.ts)
├── state/               ← stato globale (profilo, partecipazione, cambio giornata, toast)
├── app/                 ← router a hash, PWA, ponte con l'app Android (native/) e aggiornamenti (updates/)
├── components/
│   ├── ui/              ← Button, Card, Chip, Tabs, BottomSheet, Badge, ProgressBar, Icon, Toaster…
│   ├── illustrations/   ← IMMAGINI delle risposte: registro + motivi SVG divisi per tema
│   ├── charts/          ← GroupBars (regioni), AgeAvatar (generazioni)
│   ├── layout/          ← AppHeader (logo/titolo, indietro, campanella), BottomNav, Screen
│   └── brand/           ← Logo + pennellata tricolore, paesaggio, medaglia, marchi sponsor
├── features/            ← UNA CARTELLA PER SCHERMATA (come nel progetto grafico)
│   ├── welcome/         ← 1. Benvenuto (+ pannello Accedi/Registrati/Ospite)
│   ├── home/            ← 2. Domande del giorno
│   ├── question/        ← 3, 8, 9. Domanda normale, sponsorizzata, confronto prodotti
│   ├── results/         ← 4, 10. Risultati con schede Italia/Generazioni/Regioni e risultati brand
│   ├── level/           ← 5. Il tuo livello
│   ├── propose/         ← 6. Proponi una domanda
│   ├── generations/     ← 7. Rubrica «Le Generazioni si chiamano»
│   ├── business/        ← AREA AZIENDE: registrazione, dashboard, nuovo sondaggio, report, abbonamento
│   ├── archive/  profile/
│   └── shared/          ← pillola categoria, fascia "Pubblicità", avviso demo
└── styles/tokens.css    ← COLORI, font, spaziature, animazioni
android/                 ← GUSCIO ANDROID (WebView + aggiornamenti automatici)
.github/workflows/       ← compilazione automatica dell'APK su GitHub
tools/                   ← icone Android e version.json
supabase/
├── migrations/0001_schema.sql   ← database completo con RLS e funzioni server (Fase 2)
└── tests/                       ← test SQL del flusso di voto
```

**Ricette rapide**
- *Usare foto vere al posto delle illustrazioni* → metti il file in `public/images/` e scrivi `image: './images/nome.jpg'`
  nell'opzione della domanda (in `src/data/demo/seed.ts` o, in Fase 2, nel database). Le chiavi come `'city'` usano le illustrazioni.
- *Nuova illustrazione* → aggiungila al file a tema in `src/components/illustrations/motifs/`.
- *Cambiare i colori* → `src/styles/tokens.css`.
- *Cambiare il numero di domande al giorno (1–5)* → `questionsPerDay` in `src/config/appConfig.ts`.
- *Aggiungere una categoria* → `src/config/categories.ts` (+ tabella `categories` in Fase 2).
- *Nuova schermata* → cartella in `src/features/`, nome in `ROUTES` (`src/app/router.tsx`), caso in `src/App.tsx`.
- *Modificare le regole dei livelli* → `src/domain/levels.ts` e `level_for_days()` nello schema SQL.
- *Collegare Supabase* → creare `src/data/supabase/supabaseRepository.ts` che implementa `Repository`, selezionarla in `src/data/index.ts`.

## Sicurezza e limiti (onestà sui dati)

- In Fase 1 il tuo voto è salvato **solo sul dispositivo**; i voti degli altri sono **simulati** e l'app lo dichiara ovunque.
- Un identificativo nel browser non basta a garantire "una persona, un voto": cancellando i dati si potrebbe rivotare.
  La protezione vera è nello schema SQL: vincolo `UNIQUE (question_id, user_id)`, voto solo tramite `cast_vote()`,
  livelli e giornate calcolati dal server, RLS su tutte le tabelle, privilegi admin in una tabella non modificabile dagli utenti.
- In Fase 2 andranno aggiunti: CAPTCHA (es. Cloudflare Turnstile, gratuito) all'accesso anonimo, limiti di frequenza di Supabase,
  verifica della conformità GDPR prima del lancio.

Il registro delle funzionalità è in `docs/REGISTRO.md`; la parte aziende è spiegata in `docs/AZIENDE.md`.
