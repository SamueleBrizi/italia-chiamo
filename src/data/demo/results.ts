/** Costruzione dei risultati dimostrativi: voti simulati + il voto reale dell'utente. */
import { APP_CONFIG } from '@/config/appConfig';
import { AGE_BANDS, REGIONS } from '@/config/geography';
import { applyThreshold } from '@/domain/results';
import type { Profile, Question, QuestionResults, VoteReceipt } from '@/domain/types';
import { simulateTally, type SimulatedTally } from './seed';

export function buildResults(q: Question, isToday: boolean, mine: VoteReceipt | undefined, profile: Profile, demoVotesCleared = false): QuestionResults {
  const romeHour = Number(new Intl.DateTimeFormat('en-GB', { timeZone: APP_CONFIG.timeZone, hour: '2-digit', hour12: false }).format(new Date()));
  const t = demoVotesCleared ? emptyTally() : simulateTally(q.id, isToday, (romeHour + 1) / 24);

  const counts: [number, number] = [...t.counts];
  const byRegion = { ...t.byRegion };
  const byAge = { ...t.byAgeBand };
  if (mine) {
    const idx = q.options.findIndex((o) => o.id === mine.optionId) as 0 | 1;
    counts[idx] += 1;
    if (profile.region) {
      const c: [number, number] = [...byRegion[profile.region]];
      c[idx] += 1;
      byRegion[profile.region] = c;
    }
    if (profile.ageBand) {
      const c: [number, number] = [...byAge[profile.ageBand]];
      c[idx] += 1;
      byAge[profile.ageBand] = c;
    }
  }

  return {
    questionId: q.id,
    total: counts[0] + counts[1],
    counts,
    byRegion: applyThreshold(REGIONS.map((r) => ({ key: r.code, label: r.name, counts: byRegion[r.code], total: byRegion[r.code][0] + byRegion[r.code][1] }))),
    byAgeBand: applyThreshold(AGE_BANDS.map((a) => ({ key: a.code, label: a.label, counts: byAge[a.code], total: byAge[a.code][0] + byAge[a.code][1] }))),
    isDemo: !demoVotesCleared,
  };
}

/** Dopo l'azzeramento dei voti demo: nessun voto simulato, solo quelli veri. */
function emptyTally(): SimulatedTally {
  const zero = (): [number, number] => [0, 0];
  return {
    total: 0,
    counts: zero(),
    byRegion: Object.fromEntries(REGIONS.map((r) => [r.code, zero()])),
    byAgeBand: Object.fromEntries(AGE_BANDS.map((a) => [a.code, zero()])),
  };
}
