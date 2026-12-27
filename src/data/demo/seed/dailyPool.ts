/**
 * LE 36 DOMANDE QUOTIDIANE (dimostrative) — una al giorno, a rotazione.
 * Le scrive la redazione (Sandrex): in Fase 2 arrivano dal database e si
 * programmano dall'area proprietario. Qui restano come esempio e per le prove.
 */
import { o, type SeedQuestion } from './types';

const SLOT_1: SeedQuestion[] = [
  { text: 'Si vive meglio in città o in un piccolo paese?', categoryId: 'vita-quotidiana', a: o('In città', 'city'), b: o('In un piccolo paese', 'village'), cover: 'village' },
  { text: 'Meglio una casa con giardino in periferia o un appartamento in centro?', categoryId: 'vita-quotidiana', a: o('Casa con giardino', 'house'), b: o('Appartamento in centro', 'city') },
  { origin: 'community', proposerLevel: 'Voce Attiva', text: 'Sei più da alba o da tramonto?', categoryId: 'vita-quotidiana', a: o('Alba', 'sunrise'), b: o('Tramonto', 'sunset') },
  { text: 'Per andare al lavoro: bicicletta o mezzi pubblici?', categoryId: 'vita-quotidiana', a: o('Bicicletta', 'bike'), b: o('Mezzi pubblici', 'bus') },
  { text: 'Weekend ideale: mare o montagna?', categoryId: 'vita-quotidiana', a: o('Mare', 'sea'), b: o('Montagna', 'mountain') },
  { text: 'Preferisci leggere un libro di carta o in digitale?', categoryId: 'vita-quotidiana', a: o('Carta', 'book'), b: o('Digitale', 'ebook') },
  { text: 'Contanti o carta, anche per un caffè?', categoryId: 'vita-quotidiana', a: o('Contanti', 'cash'), b: o('Carta', 'card') },
  { origin: 'community', proposerLevel: 'Partecipante', text: 'Messaggi scritti o note vocali?', categoryId: 'vita-quotidiana', a: o('Messaggi scritti', 'chat'), b: o('Note vocali', 'voice') },
];

const SLOT_2: SeedQuestion[] = [
  { text: 'I giovani oggi hanno più opportunità di ieri?', categoryId: 'societa', a: o('Sì, più di ieri', 'yes'), b: o('No, meno di ieri', 'no'), kind: 'generazioni', fromAgeBand: '60+', toAgeBand: '18-29' },
  { text: "Se potessi tornare a vent'anni, rifaresti le stesse scelte?", categoryId: 'societa', a: o('Sì, le rifarei', 'yes'), b: o('No, cambierei', 'no'), kind: 'generazioni', fromAgeBand: '18-29', toAgeBand: '60+' },
  { text: "A vent'anni avreste rinunciato allo smartphone per una settimana?", categoryId: 'tecnologia', a: o('Sì, senza problemi', 'yes'), b: o('No, impossibile', 'phone'), kind: 'generazioni', fromAgeBand: '60+', toAgeBand: '18-29' },
  { text: 'Per dire qualcosa di importante: lettera scritta a mano o messaggio?', categoryId: 'societa', a: o('Lettera a mano', 'letter'), b: o('Messaggio', 'chat'), kind: 'generazioni', fromAgeBand: '45-59', toAgeBand: '18-29' },
  { text: 'Oggi è più difficile comprare casa rispetto a trent’anni fa?', categoryId: 'societa', a: o('Sì, molto più difficile', 'house'), b: o('No, è come allora', 'no'), kind: 'generazioni', fromAgeBand: '18-29', toAgeBand: '45-59' },
  { text: 'La musica di una volta era più bella di quella di oggi?', categoryId: 'tempo-libero', a: o('Quella di una volta', 'vinyl'), b: o('Quella di oggi', 'headphones'), kind: 'generazioni', fromAgeBand: '30-44', toAgeBand: '60+' },
  { text: 'Il posto fisso è ancora un sogno?', categoryId: 'lavoro', a: o('Sì, lo è ancora', 'office'), b: o('No, meglio la libertà', 'laptop'), kind: 'generazioni', fromAgeBand: '60+', toAgeBand: '30-44' },
  { text: 'Da ragazzi si usciva di più rispetto a oggi?', categoryId: 'societa', a: o('Sì, molto di più', 'friends'), b: o('No, uguale', 'no'), kind: 'generazioni', fromAgeBand: '45-59', toAgeBand: '18-29' },
];

const SLOT_3: SeedQuestion[] = [
  { text: 'Meglio un lavoro stabile o uno più flessibile?', categoryId: 'lavoro', a: o('Stabile', 'office'), b: o('Flessibile', 'laptop') },
  { text: 'In ufficio o in smart working?', categoryId: 'lavoro', a: o('In ufficio', 'office'), b: o('Smart working', 'laptop'), cover: 'laptop' },
  { text: 'Lavoreresti quattro giorni a settimana con orari più lunghi?', categoryId: 'lavoro', a: o('Sì, volentieri', 'yes'), b: o('No, meglio cinque', 'no'), cover: 'calendar' },
  { text: 'Meglio un lavoro sicuro o un lavoro che ti appassiona?', categoryId: 'lavoro', a: o('Sicuro', 'briefcase'), b: o('Che appassiona', 'heart') },
  { origin: 'community', proposerLevel: "Voce d'Italia", text: 'Secondo te, la tecnologia ci rende più liberi o più dipendenti?', categoryId: 'tecnologia', a: o('Più liberi', 'bird'), b: o('Più dipendenti', 'phone') },
  { text: "Ti fidi di più di una recensione online o del consiglio di un amico?", categoryId: 'tecnologia', a: o('Recensione online', 'phone'), b: o('Consiglio di un amico', 'friends') },
  { text: "L'intelligenza artificiale al lavoro è più un'opportunità o un rischio?", categoryId: 'lavoro', a: o('Opportunità', 'bulb'), b: o('Rischio', 'warning') },
  { text: 'Pausa pranzo: schiscetta da casa o pranzo al bar?', categoryId: 'lavoro', a: o('Schiscetta', 'lunchbox'), b: o('Al bar', 'coffee') },
];

const SLOT_5: SeedQuestion[] = [
  { text: 'La domenica è ancora un giorno "speciale"?', categoryId: 'costumi-tradizioni', a: o('Sì, è speciale', 'family-table'), b: o('No, come gli altri', 'sofa'), cover: 'family-table' },
  { text: 'La pizza si mangia con le mani o con forchetta e coltello?', categoryId: 'costumi-tradizioni', a: o('Con le mani', 'pizza'), b: o('Forchetta e coltello', 'cutlery') },
  { origin: 'community', proposerLevel: 'Voce Attiva', text: 'Il cappuccino dopo pranzo: si può fare?', categoryId: 'costumi-tradizioni', a: o('Certo che sì', 'cappuccino'), b: o('Assolutamente no', 'no') },
  { text: 'Natale con i tuoi o Natale con chi vuoi?', categoryId: 'costumi-tradizioni', a: o('Con i miei', 'family-table'), b: o('Con chi voglio', 'friends') },
  { text: 'Il sugo della domenica: ricetta di famiglia o sperimentare?', categoryId: 'costumi-tradizioni', a: o('Ricetta di famiglia', 'pot'), b: o('Sperimentare', 'bulb') },
  { text: 'Il caffè al bar: al banco o seduti al tavolino?', categoryId: 'costumi-tradizioni', a: o('Al banco', 'coffee'), b: o('Al tavolino', 'cafe-table') },
  { text: 'Lo smartphone a tavola: si può tenere o va messo via?', categoryId: 'costumi-tradizioni', a: o('Si può tenere', 'phone'), b: o('Va messo via', 'family-table') },
  { text: 'Film al cinema o a casa sul divano?', categoryId: 'tempo-libero', a: o('Al cinema', 'cinema'), b: o('Sul divano', 'sofa') },
];

/** Domande aggiuntive per arrivare a 36 in rotazione. */
const EXTRA: SeedQuestion[] = [
  { text: 'Meglio colazione dolce o salata?', categoryId: 'cibo', a: o('Dolce', 'cappuccino'), b: o('Salata', 'cutlery') },
  { text: 'Le vacanze: in Italia o all’estero?', categoryId: 'viaggi', a: o('In Italia', 'village'), b: o('All’estero', 'plane') },
  { text: 'La sera preferisci uscire o restare a casa?', categoryId: 'tempo-libero', a: o('Uscire', 'friends'), b: o('Restare a casa', 'sofa') },
  { text: 'Fai la raccolta differenziata con attenzione?', categoryId: 'societa', a: o('Sì, sempre', 'yes'), b: o('Non sempre', 'no') },
];

/** Ordine misto: vita quotidiana, generazioni, lavoro, costumi… così ogni giorno cambia tema. */
export const DAILY_POOL: SeedQuestion[] = (() => {
  const groups = [SLOT_1, SLOT_2, SLOT_3, SLOT_5];
  const out: SeedQuestion[] = [];
  for (let i = 0; i < 8; i++) for (const g of groups) out.push(g[i]);
  return [...out, ...EXTRA];
})();
