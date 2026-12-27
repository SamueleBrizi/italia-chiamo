/** Area proprietario in modalità dimostrativa: metriche, approvazioni, azzeramento voti demo. */
import { APP_CONFIG } from '@/config/appConfig';
import { REGIONS } from '@/config/geography';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import type { OwnerMetrics } from '@/domain/metrics';
import { DomainError } from '@/domain/types';
import type { ModerationTarget, PendingReview } from '../repository';
import { publishPoll, publishProposal } from './moderation';
import { questionsForDay, simulateTally, sponsoredForDay } from './seed';
import type { DemoState } from './state';

const PENDING = ['inviata', 'in_revisione', 'approvata', 'programmata'];

/** Voti simulati di un giorno (domanda del giorno + sondaggi aziendali). */
function simulatedVotes(day: string, today: string): number {
  const qs = [...questionsForDay(day, APP_CONFIG.questionsPerDay), ...sponsoredForDay(day, APP_CONFIG.sponsoredPerDay)];
  return qs.reduce((sum, q) => sum + simulateTally(q.id, day === today, 1).total, 0);
}

export function ownerMetrics(s: DemoState): OwnerMetrics {
  const today = dayKeyOf();
  const days = Array.from({ length: 7 }, (_, i) => shiftDayKey(today, i - 6));
  const myVotesOn = (d: string) => Object.values(s.votes).filter((v) => dayKeyOf(new Date(v.castAt)) === d).length;
  const sim = !s.demoVotesCleared;
  const votesByDay = days.map((day) => ({ day, votes: (sim ? simulatedVotes(day, today) : 0) + myVotesOn(day) }));

  // Regioni: dalla domanda di oggi simulata (solo per mostrare l'aspetto della tabella)
  const t = sim ? simulateTally(questionsForDay(today, 1)[0].id, false, 1) : null;
  const topRegions = t
    ? REGIONS.map((r) => ({ label: r.name, votes: t.byRegion[r.code][0] + t.byRegion[r.code][1] }))
        .sort((a, b) => b.votes - a.votes)
        .slice(0, 5)
    : s.profile.region && myVotesOn(today)
      ? [{ label: REGIONS.find((r) => r.code === s.profile.region)!.name, votes: myVotesOn(today) }]
      : [];

  const shares7 = s.shares.filter((x) => dayKeyOf(new Date(x.at)) >= days[0]);
  return {
    votesByDay,
    activeToday: (sim ? Math.round(votesByDay[6].votes / 1.6) : 0) + (myVotesOn(today) ? 1 : 0),
    returnNextDay: sim ? 46 : 0,
    returnWeek: sim ? 31 : 0,
    shares7d: (sim ? 412 : 0) + shares7.length,
    sharesWhatsapp7d: (sim ? 356 : 0) + shares7.filter((x) => x.channel === 'whatsapp').length,
    topRegions,
    demoVotes: sim ? votesByDay.reduce((a, d) => a + d.votes, 0) : 0,
    isDemo: sim,
  };
}

export function pendingReview(s: DemoState): PendingReview {
  const b = s.account.business;
  return {
    businesses: b && b.verification === 'in_verifica' ? [b] : [],
    polls: b ? s.businessPolls.filter((p) => PENDING.includes(p.status)).map((p) => ({ ...p, companyName: b.companyName })) : [],
    proposals: s.proposals.filter((p) => PENDING.includes(p.status)),
  };
}

export function moderate(s: DemoState, item: ModerationTarget, action: 'approva' | 'rifiuta') {
  if (item.type === 'azienda') {
    if (!s.account.business) throw new DomainError('QUESTION_NOT_FOUND', 'Azienda non trovata.');
    s.account.business.verification = action === 'approva' ? 'verificata' : 'respinta';
    return;
  }
  if (item.type === 'sondaggio') {
    const p = s.businessPolls.find((x) => x.id === item.id);
    if (!p) throw new DomainError('QUESTION_NOT_FOUND', 'Sondaggio non trovato.');
    if (action === 'approva') publishPoll(s, p);
    else p.status = 'rifiutata';
    return;
  }
  const p = s.proposals.find((x) => x.id === item.id);
  if (!p) throw new DomainError('QUESTION_NOT_FOUND', 'Proposta non trovata.');
  if (action === 'approva') publishProposal(s, p);
  else p.status = 'rifiutata';
}

/**
 * Azzeramento dei voti dimostrativi (lancio pubblico): spariscono i voti simulati.
 * I voti veri restano (in demo: quelli che hai dato tu su questo dispositivo).
 */
export function resetDemoVotes(s: DemoState): number {
  const removed = s.demoVotesCleared ? 0 : ownerMetrics(s).demoVotes - Object.keys(s.votes).length;
  s.demoVotesCleared = true;
  return Math.max(0, removed);
}
