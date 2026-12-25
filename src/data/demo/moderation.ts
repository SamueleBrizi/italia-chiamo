/**
 * REDAZIONE SIMULATA (solo demo)
 * Fa avanzare proposte e sondaggi di uno stato, come farà la redazione dal
 * pannello amministratore in Fase 2. Quando un contenuto è "pubblicato" diventa
 * una domanda visibile nell'archivio con la sua etichetta di origine.
 */
import { levelForDays } from '@/domain/levels';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import type { ProposalStatus, Question } from '@/domain/types';
import type { DemoState } from './state';

const FLOW: ProposalStatus[] = ['inviata', 'in_revisione', 'approvata', 'programmata', 'pubblicata'];
const next = (st: ProposalStatus): ProposalStatus => (st === 'rifiutata' || st === 'pubblicata' ? st : FLOW[FLOW.indexOf(st) + 1]);

export function advanceAll(s: DemoState) {
  const day = shiftDayKey(dayKeyOf(), -1); // pubblicata "ieri": già chiusa, risultati consultabili

  for (const p of s.proposals) {
    const before = p.status;
    p.status = next(p.status);
    if (before !== 'pubblicata' && p.status === 'pubblicata') {
      const id = `pub-${p.id}`;
      const q: Question = {
        id,
        text: p.text,
        categoryId: p.categoryId,
        options: [
          { id: `${id}-a`, label: p.optionA },
          { id: `${id}-b`, label: p.optionB },
        ],
        dayKey: day,
        kind: p.targetAgeBand ? 'generazioni' : 'standard',
        toAgeBand: p.targetAgeBand,
        origin: 'community',
        proposerLevel: levelForDays(s.participationDays.length + s.simulatedDays).name,
        cover: 'friends',
        isDemo: true,
      };
      s.published.unshift(q);
    }
  }

  const b = s.account.business;
  for (const p of s.businessPolls) {
    const before = p.status;
    p.status = next(p.status);
    if (b && before !== 'pubblicata' && p.status === 'pubblicata') {
      const id = `pub-${p.id}`;
      s.published.unshift({
        id,
        text: p.text,
        categoryId: p.categoryId,
        options: [
          { id: `${id}-a`, label: p.optionA, caption: p.captionA || undefined, image: p.imageA },
          { id: `${id}-b`, label: p.optionB, caption: p.captionB || undefined, image: p.imageB },
        ],
        dayKey: day,
        kind: 'sponsorizzata',
        sponsorType: p.type,
        sponsor: { name: b.companyName, color: b.brandColor, isFictional: false },
        origin: 'azienda',
        toAgeBand: p.targetAgeBand,
        cover: p.imageA ?? 'bulb',
        isDemo: true,
      });
    }
  }
}
