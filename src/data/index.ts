import { DATA_SOURCE } from '@/config/appConfig';
import type { Repository } from './repository';
export type { ModerationTarget, PendingReview } from './repository';
import { DemoRepository } from './demo/demoRepository';

/**
 * Punto unico di scelta della sorgente dati.
 * Fase 2: creare `data/supabase/supabaseRepository.ts` e restituirla quando
 * DATA_SOURCE === 'supabase'.
 */
function createRepository(): Repository {
  if (DATA_SOURCE === 'supabase') {
    console.warn('[ITALIA CHIAMÒ] Repository Supabase non ancora collegato (Fase 2): uso i dati dimostrativi.');
  }
  return new DemoRepository();
}

export const repository: Repository = createRepository();

/** Strumenti di test disponibili solo in modalità demo. */
export const demoTools = repository instanceof DemoRepository ? repository : null;
