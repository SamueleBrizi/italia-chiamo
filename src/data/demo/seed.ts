/**
 * DATI DIMOSTRATIVI
 * -----------------
 * Domande di esempio e generatore di voti SIMULATI per la Fase 1.
 * Ogni domanda ha `isDemo: true` e l'interfaccia mostra sempre l'etichetta
 * "Dati dimostrativi". I brand delle sponsorizzazioni sono inventati.
 */
import type { AgeBand } from '@/config/geography';
import { AGE_BANDS, REGIONS } from '@/config/geography';
import { shiftDayKey } from '@/domain/dates';
import type { Question, QuestionKind, Sponsor } from '@/domain/types';

interface SeedOption {
  label: string;
  image?: string;
  caption?: string;
}

interface SeedQuestion {
  text: string;
  categoryId: string;
  a: SeedOption;
  b: SeedOption;
  kind?: QuestionKind;
  fromAgeBand?: AgeBand;
  toAgeBand?: AgeBand;
  sponsor?: Sponsor;
  sponsorType?: Question['sponsorType'];
  note?: string;
  cover?: string;
  /** Origine: proposta di un cittadino (con il suo livello) o redazione. */
  origin?: Question['origin'];
  proposerLevel?: string;
}

const o = (label: string, image?: string, caption?: string): SeedOption => ({ label, image, caption });

/*
 * EDIZIONE QUOTIDIANA DIMOSTRATIVA — 5 "slot" come nel progetto grafico:
 *  1. Vita quotidiana  2. Generazioni  3. Lavoro  4. Brand  5. Costumi e tradizioni
 * Ogni slot ha 8 domande che ruotano giorno per giorno (nessuna ripetizione in 8 giorni).
 * I marchi sono DI FANTASIA: nessun marchio reale è presentato come partner.
 */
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

const SLOT_4: SeedQuestion[] = [
  {
    text: 'Quando compri il caffè per casa, cosa conta di più?', categoryId: 'cibo', a: o('Il gusto', 'coffee'), b: o('Il prezzo', 'piggy'),
    kind: 'sponsorizzata', sponsorType: 'abitudini', sponsor: { name: 'Caffè Aurora', color: '#3B2416', isFictional: true },
    note: 'Domanda realizzata in collaborazione con Caffè Aurora per conoscere le preferenze degli italiani.',
  },
  {
    text: 'Quale nuova confezione di pasta preferisci?', categoryId: 'cibo', a: o('Confezione A', 'pack-classic', 'Classica rinnovata'), b: o('Confezione B', 'pack-eco', 'Ecologica'),
    kind: 'sponsorizzata', sponsorType: 'prodotto', sponsor: { name: 'Pastificio Sole', color: '#1D4F9C', isFictional: true },
    note: 'Pastificio Sole sta valutando una nuova confezione. La tua opinione è importante!', cover: 'pack-eco',
  },
  {
    text: 'Preferisci ricevere tutti gli episodi di una serie insieme o uno alla settimana?', categoryId: 'tempo-libero', a: o('Tutti insieme', 'tv-all'), b: o('Uno alla settimana', 'tv-weekly'),
    kind: 'sponsorizzata', sponsorType: 'servizio', sponsor: { name: 'Lumina TV', color: '#5B2A86', isFictional: true },
    note: 'Lumina TV vuole capire come preferisci guardare le serie.',
  },
  {
    text: 'A parità di tempo, per un viaggio scegli il treno o l’aereo?', categoryId: 'viaggi', a: o('Treno', 'train'), b: o('Aereo', 'plane'),
    kind: 'sponsorizzata', sponsorType: 'abitudini', sponsor: { name: 'Treni Alba', color: '#B0262F', isFictional: true },
    note: 'Domanda realizzata in collaborazione con Treni Alba.',
  },
  {
    text: 'Per il caffè a casa: capsule o moka?', categoryId: 'cibo', a: o('Capsule', 'capsule'), b: o('Moka', 'moka'),
    kind: 'sponsorizzata', sponsorType: 'prodotto', sponsor: { name: 'Caffè Aurora', color: '#3B2416', isFictional: true },
    note: 'Caffè Aurora sta progettando una nuova linea per la casa.',
  },
  {
    text: 'Per la banca usi di più l’app o la filiale?', categoryId: 'tecnologia', a: o('L’app', 'phone'), b: o('La filiale', 'bank'),
    kind: 'sponsorizzata', sponsorType: 'servizio', sponsor: { name: 'Banca Futura', color: '#0F5F6B', isFictional: true },
    note: 'Banca Futura vuole migliorare i propri servizi.',
  },
  {
    text: 'Quale nuova confezione di caffè preferisci?', categoryId: 'cibo', a: o('Confezione A', 'pack-coffee-a', 'Lattina classica'), b: o('Confezione B', 'pack-coffee-b', 'Busta riciclabile'),
    kind: 'sponsorizzata', sponsorType: 'prodotto', sponsor: { name: 'Caffè Aurora', color: '#3B2416', isFictional: true },
    note: 'Caffè Aurora sta valutando un nuovo formato. La tua opinione è importante!',
  },
  {
    text: 'Fai la spesa più spesso online o al negozio?', categoryId: 'vita-quotidiana', a: o('Online', 'phone'), b: o('Al negozio', 'cart'),
    kind: 'sponsorizzata', sponsorType: 'servizio', sponsor: { name: 'Mercato Verde', color: '#2E7D32', isFictional: true },
    note: 'Domanda realizzata in collaborazione con Mercato Verde.',
  },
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

/** Ordine degli slot nella giornata. */
export const SLOTS = [SLOT_1, SLOT_2, SLOT_3, SLOT_4, SLOT_5];

/** Giorni di archivio dimostrativo: oggi + 7 giorni = 8 edizioni senza ripetizioni (ogni slot ha 8 domande). */
export const ARCHIVE_DAYS = 7;

const dayNumber = (dayKey: string) => Math.floor(Date.parse(`${dayKey}T12:00:00Z`) / 86_400_000);

function toQuestion(seed: SeedQuestion, dayKey: string, slot: number): Question {
  const id = `demo-${dayKey}-${slot + 1}`;
  const opt = (x: SeedOption, k: string) => ({ id: `${id}-${k}`, label: x.label, image: x.image, caption: x.caption });
  return {
    id,
    text: seed.text,
    categoryId: seed.categoryId,
    options: [opt(seed.a, 'a'), opt(seed.b, 'b')],
    dayKey,
    kind: seed.kind ?? 'standard',
    fromAgeBand: seed.fromAgeBand,
    toAgeBand: seed.toAgeBand,
    sponsor: seed.sponsor,
    sponsorType: seed.sponsorType,
    note: seed.note,
    cover: seed.cover ?? (seed.kind === 'generazioni' ? 'generations' : seed.a.image),
    origin: seed.origin ?? (seed.kind === 'sponsorizzata' ? 'azienda' : 'redazione'),
    proposerLevel: seed.proposerLevel,
    isDemo: true,
  };
}

/** Domande di un giorno (da 1 a 5, nell'ordine degli slot). */
export function questionsForDay(dayKey: string, _todayKey: string, perDay: number): Question[] {
  const n = dayNumber(dayKey);
  return SLOTS.slice(0, Math.max(1, Math.min(5, perDay))).map((pool, slot) => toQuestion(pool[((n % pool.length) + pool.length) % pool.length], dayKey, slot));
}

/** Tutte le domande dimostrative chiuse, dalla più recente. */
export function archiveQuestions(todayKey: string, perDay: number): Question[] {
  const out: Question[] = [];
  for (let k = 1; k <= ARCHIVE_DAYS; k++) out.push(...questionsForDay(shiftDayKey(todayKey, -k), todayKey, perDay));
  return out;
}

/* ------------------------------------------------------------------ */
/* Generatore deterministico di voti simulati                          */
/* ------------------------------------------------------------------ */

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

/** Peso approssimativo della popolazione per regione (solo per rendere credibile la demo). */
const REGION_WEIGHT: Record<string, number> = {
  ABR: 2.1, BAS: 0.9, CAL: 3.1, CAM: 9.5, EMR: 7.5, FVG: 2.0, LAZ: 9.7, LIG: 2.5, LOM: 16.9, MAR: 2.5,
  MOL: 0.5, PIE: 7.2, PUG: 6.6, SAR: 2.7, SIC: 8.1, TOS: 6.2, TAA: 1.8, UMB: 1.5, VDA: 0.2, VEN: 8.2,
};

export interface SimulatedTally {
  total: number;
  counts: [number, number];
  byRegion: Record<string, [number, number]>;
  byAgeBand: Record<string, [number, number]>;
}

/**
 * Voti simulati per una domanda. Deterministici: stessi numeri a ogni apertura.
 * Solo una parte dei partecipanti dichiara regione (≈85%) e fascia d'età (≈80%),
 * come accadrà nella realtà.
 */
export function simulateTally(questionId: string, isToday: boolean, hourFraction: number): SimulatedTally {
  const r = rng(hash(questionId));
  const fullTotal = Math.floor(1800 + r() * 5200);
  const total = isToday ? Math.max(120, Math.floor(fullTotal * (0.25 + 0.75 * hourFraction))) : fullTotal;
  const p = 0.28 + r() * 0.44; // quota opzione A
  const genSkew = (r() - 0.5) * 0.36; // differenza tra giovani e anziani

  const byRegion: Record<string, [number, number]> = {};
  const wSum = Object.values(REGION_WEIGHT).reduce((s, w) => s + w, 0);
  for (const reg of REGIONS) {
    const n = Math.floor(total * 0.85 * (REGION_WEIGHT[reg.code] / wSum) * (0.75 + r() * 0.5));
    const pr = clamp(p + (r() - 0.5) * 0.2);
    const a = Math.round(n * pr);
    byRegion[reg.code] = [a, n - a];
  }

  const ageW = [0.22, 0.29, 0.28, 0.21];
  const byAgeBand: Record<string, [number, number]> = {};
  AGE_BANDS.forEach((band, i) => {
    const n = Math.floor(total * 0.8 * ageW[i]);
    const pa = clamp(p + genSkew * (1.5 - i) * 0.66 + (r() - 0.5) * 0.04);
    const a = Math.round(n * pa);
    byAgeBand[band.code] = [a, n - a];
  });

  const a = Math.round(total * p);
  return { total, counts: [a, total - a], byRegion, byAgeBand };
}

const clamp = (x: number) => Math.min(0.94, Math.max(0.06, x));
