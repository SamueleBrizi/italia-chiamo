/**
 * TESTI DI PRIVACY E TERMINI — italiano semplice.
 * Modificare qui i testi. Le parti tra [quadre] vanno completate prima del lancio
 * e l'insieme va fatto rivedere da un professionista (avvocato / consulente privacy).
 */
export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const PRIVACY: LegalDoc = {
  title: 'Privacy',
  updated: '27 dicembre 2026',
  intro: 'In breve: raccogliamo il minimo indispensabile, mostriamo solo risultati di gruppo e non vendiamo i tuoi dati a nessuno.',
  sections: [
    {
      title: 'Chi è responsabile dei dati',
      paragraphs: ['ITALIA CHIAMÒ, gestita da [nome e cognome o ragione sociale del titolare]. Per qualsiasi richiesta: [email di contatto].'],
    },
    {
      title: 'Quali dati raccogliamo',
      paragraphs: [
        'I tuoi voti, collegati a un codice anonimo del tuo dispositivo o del tuo account.',
        'Regione e generazione (fascia d’età), solo se decidi di indicarle. Non chiediamo mai la data di nascita.',
        'La tua email, solo se scegli di creare un account per non perdere serie e punti.',
        'Per le aziende: dati aziendali (ragione sociale, partita IVA, sede) e nome ed email del referente.',
        'Dati tecnici minimi per proteggere il servizio da bot e voti ripetuti.',
      ],
    },
    {
      title: 'Cosa NON raccogliamo',
      paragraphs: ['Niente posizione GPS, rubrica, foto personali o pubblicità basata sul tuo comportamento. Quando condividi su WhatsApp, il messaggio lo invii tu: non vediamo a chi.'],
    },
    {
      title: 'Perché li usiamo',
      paragraphs: ['Per far funzionare il voto (un voto per domanda), mostrarti i risultati, calcolare serie, punti e badge e impedire abusi.'],
    },
    {
      title: 'Risultati solo di gruppo',
      paragraphs: [
        'Mostriamo solo percentuali e totali. I gruppi con meno di 30 voti non vengono mostrati, così nessuno può essere riconosciuto.',
        'Le aziende vedono solo risultati aggregati dei loro sondaggi: mai nomi, email o voti singoli. Non vendiamo dati personali.',
      ],
    },
    {
      title: 'Dove sono conservati',
      paragraphs: ['Su server di fornitori affidabili: database Supabase (in Unione Europea) e sito su Netlify. I pagamenti delle aziende, quando saranno attivi, passeranno da Stripe: noi non vediamo i dati della carta.'],
    },
    {
      title: 'Per quanto tempo',
      paragraphs: ['Finché usi l’app. Se chiedi la cancellazione, eliminiamo account ed email; i voti restano solo come numeri anonimi nei totali.'],
    },
    {
      title: 'I tuoi diritti',
      paragraphs: ['Puoi chiedere di vedere, correggere o cancellare i tuoi dati e opporti al loro uso scrivendo a [email di contatto]. Puoi anche fare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).'],
    },
    {
      title: 'Età',
      paragraphs: ['Il servizio è riservato ai maggiorenni (18 anni o più).'],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: 'Termini d’uso',
  updated: '27 dicembre 2026',
  intro: 'Le regole sono poche e servono a rendere i risultati affidabili per tutti.',
  sections: [
    {
      title: 'Il servizio',
      paragraphs: ['ITALIA CHIAMÒ pubblica ogni giorno una domanda con due risposte. Per le persone è gratuito.'],
    },
    {
      title: 'Un voto, una persona',
      paragraphs: ['Si vota una volta per domanda e il voto non si può cambiare. Sono vietati bot, account multipli, voti comprati o falsi e qualsiasi tentativo di alterare i risultati. In questi casi possiamo annullare i voti e sospendere l’account.'],
    },
    {
      title: 'Cosa rappresentano i risultati',
      paragraphs: ['I risultati descrivono chi partecipa a ITALIA CHIAMÒ, non tutta la popolazione italiana. Non sono un sondaggio statistico ufficiale.'],
    },
    {
      title: 'Proposte dei cittadini',
      paragraphs: ['Le domande proposte devono essere chiare e rispettose. La redazione può correggerle, programmarle o rifiutarle. Pubblicandole mostriamo il livello dell’autore, mai il nome.'],
    },
    {
      title: 'Aziende',
      paragraphs: [
        'Le aziende usano un account separato e verificato. I loro sondaggi sono sempre etichettati «Pubblicità» e passano dalla redazione prima della pubblicazione. Massimo 3 al giorno.',
        'Primo mese gratuito, poi 20 € al mese. I pagamenti saranno attivati solo più avanti, con contratto e fattura: oggi non viene addebitato nulla.',
        'Le aziende ricevono solo risultati aggregati e non possono modificare voti, percentuali o domande pubblicate.',
      ],
    },
    {
      title: 'Modifiche',
      paragraphs: ['Se cambiamo queste regole lo diremo nell’app. Per qualsiasi dubbio: [email di contatto]. Si applica la legge italiana.'],
    },
  ],
};
