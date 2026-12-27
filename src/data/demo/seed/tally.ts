/** Generatore deterministico di voti SIMULATI (solo modalità dimostrativa). */
import { AGE_BANDS, REGIONS } from '@/config/geography';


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
