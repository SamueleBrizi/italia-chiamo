/**
 * SONDAGGI AZIENDALI DIMOSTRATIVI — marchi DI FANTASIA, sempre etichettati «Pubblicità».
 * Compaiono nella sezione separata "Sondaggi delle aziende", mai al posto della domanda del giorno.
 */
import { o, type SeedQuestion } from './types';

export const SPONSORED_POOL: SeedQuestion[] = [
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
