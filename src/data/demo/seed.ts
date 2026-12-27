/**
 * DATI DIMOSTRATIVI — punto di accesso unico.
 *  seed/dailyPool.ts      le 36 domande quotidiane
 *  seed/sponsoredPool.ts  sondaggi aziendali di esempio (marchi di fantasia)
 *  seed/rotation.ts       quale domanda esce in quale giorno
 *  seed/tally.ts          voti simulati
 */
export { DAILY_POOL } from './seed/dailyPool';
export { SPONSORED_POOL } from './seed/sponsoredPool';
export { ARCHIVE_DAYS, archiveQuestions, questionsForDay, sponsoredForDay } from './seed/rotation';
export { simulateTally, type SimulatedTally } from './seed/tally';
