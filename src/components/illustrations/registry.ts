/**
 * REGISTRO DELLE ILLUSTRAZIONI
 * Per aggiungerne una: scrivila nel file a tema dentro ./motifs e sarà
 * disponibile con la sua chiave (es. image: 'city' in una domanda).
 */
import { FOOD } from './motifs/food';
import { LEISURE } from './motifs/leisure';
import { PEOPLE } from './motifs/people';
import { PLACES } from './motifs/places';
import { PRODUCTS } from './motifs/products';
import { SYMBOLS } from './motifs/symbols';
import { TECH } from './motifs/tech';
import type { Motif } from './motifs/types';

export const MOTIFS: Record<string, Motif> = { ...PLACES, ...SYMBOLS, ...FOOD, ...PRODUCTS, ...TECH, ...LEISURE, ...PEOPLE };

export const hasMotif = (key?: string): key is string => !!key && key in MOTIFS;
