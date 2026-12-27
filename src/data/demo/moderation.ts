/**
 * REDAZIONE SIMULATA (solo demo)
 * - advanceAll: fa avanzare tutto di uno stato (strumento di prova rapido)
 * - publishProposal / publishPoll: usati dall'area proprietario ("Approva e pubblica")
 * Un contenuto pubblicato diventa una domanda nell'archivio con la sua etichetta di origine.
 * In Fase 2 lo fa il pannello amministratore con le funzioni SQL admin_*.
 */
import type { BusinessPoll } from '@/domain/businessPolls';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import { levelForDays } from '@/domain/levels';
import type { Proposal, ProposalStatus } from '@/domain/types';
import type { DemoState } from './state';

const FLOW: ProposalStatus[] = ['inviata', 'in_revisione', 'approvata', 'programmata', 'pubblicata'];
const next = (st: ProposalStatus): ProposalStatus => (st === 'rifiutata' || st === 'pubblicata' ? st : FLOW[FLOW.indexOf(st) + 1]);

/** Pubblicata "ieri": già chiusa, risultati consultabili subito. */
const publishDay = () => shiftDayKey(dayKeyOf(), -1);

export function publishProposal(s: DemoState, p: Proposal) {
  p.status = 'pubblicata';
  const id = `pub-${p.id}`;
  if (s.published.some((q) => q.id === id)) return;
  s.published.unshift({
    id,
    text: p.text,
    categoryId: p.categoryId,
    options: [
      { id: `${id}-a`, label: p.optionA },
      { id: `${id}-b`, label: p.optionB },
    ],
    dayKey: publishDay(),
    kind: p.targetAgeBand ? 'generazioni' : 'standard',
    toAgeBand: p.targetAgeBand,
    origin: 'community',
    proposerLevel: levelForDays(s.participationDays.length + s.simulatedDays).name,
    cover: 'friends',
    isDemo: true,
  });
}

export function publishPoll(s: DemoState, p: BusinessPoll) {
  const b = s.account.business;
  if (!b) return;
  p.status = 'pubblicata';
  const id = `pub-${p.id}`;
  if (s.published.some((q) => q.id === id)) return;
  s.published.unshift({
    id,
    text: p.text,
    categoryId: p.categoryId,
    options: [
      { id: `${id}-a`, label: p.optionA, caption: p.captionA || undefined, image: p.imageA },
      { id: `${id}-b`, label: p.optionB, caption: p.captionB || undefined, image: p.imageB },
    ],
    dayKey: publishDay(),
    kind: 'sponsorizzata',
    sponsorType: p.type,
    sponsor: { name: b.companyName, color: b.brandColor, isFictional: false },
    origin: 'azienda',
    toAgeBand: p.targetAgeBand,
    cover: p.imageA ?? 'bulb',
    isDemo: true,
  });
}

export function advanceAll(s: DemoState) {
  for (const p of s.proposals) {
    const st = next(p.status);
    if (st === 'pubblicata' && p.status !== 'pubblicata') publishProposal(s, p);
    else p.status = st;
  }
  for (const p of s.businessPolls) {
    const st = next(p.status);
    if (st === 'pubblicata' && p.status !== 'pubblicata') publishPoll(s, p);
    else p.status = st;
  }
}
