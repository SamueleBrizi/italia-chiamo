/**
 * IMPLEMENTAZIONE DIMOSTRATIVA DEL REPOSITORY (Fase 1)
 * ---------------------------------------------------
 * Simula il backend nel browser. I TUOI voti, profilo, proposte e dati aziendali
 * restano su questo dispositivo; i voti degli altri sono SIMULATI.
 * Le regole (voto unico, risultati dopo il voto, quote, verifica aziende,
 * abbonamento) sono le stesse che il database applicherà in Fase 2.
 *
 * Moduli:
 *  - state.ts          stato locale e caricamento/salvataggio
 *  - seed.ts           domande dimostrative e voti simulati
 *  - results.ts        costruzione dei risultati
 *  - businessStore.ts  account aziendali e sondaggi
 *  - moderation.ts     redazione simulata (avanzamento stati)
 *
 * Limite noto: un archivio nel browser non impedisce di rivotare cancellando i
 * dati del sito. La protezione vera è nello schema SQL (vedi /supabase).
 */
import { APP_CONFIG } from '@/config/appConfig';
import { BUSINESS_CONFIG } from '@/config/business';
import type { BusinessRegistrationDraft } from '@/domain/accounts';
import type { BusinessPollDraft } from '@/domain/businessPolls';
import type { ActivityStats } from '@/domain/gamification';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import { levelForDays } from '@/domain/levels';
import { validateProposal, type ProposalDraft } from '@/domain/proposals';
import { DomainError, type ArchiveFilter, type Participation, type Profile, type Proposal, type Question, type QuestionResults, type VoteReceipt } from '@/domain/types';
import type { ModerationTarget, Repository } from '../repository';
import { businessRemaining, registerBusiness, submitBusinessPoll } from './businessStore';
import { advanceAll } from './moderation';
import { moderate, ownerMetrics, pendingReview, resetDemoVotes } from './owner';
import { buildResults } from './results';
import { archiveQuestions, questionsForDay, sponsoredForDay } from './seed';
import { clearState, latency, loadState, saveState } from './state';

export class DemoRepository implements Repository {
  readonly mode = 'demo' as const;

  private today() {
    return dayKeyOf();
  }

  /** Archivio: domande pubblicate da proposte/aziende + domande dimostrative. */
  private archive(): Question[] {
    const today = this.today();
    return [...loadState().published, ...archiveQuestions(today, APP_CONFIG.questionsPerDay, APP_CONFIG.sponsoredPerDay)];
  }

  private allQuestions(): Question[] {
    const today = this.today();
    return [...questionsForDay(today, APP_CONFIG.questionsPerDay), ...sponsoredForDay(today, APP_CONFIG.sponsoredPerDay), ...this.archive()];
  }

  /* ---------------- Domande e voti ---------------- */

  async getTodayQuestions(dayKey: string): Promise<Question[]> {
    await latency();
    return questionsForDay(dayKey, APP_CONFIG.questionsPerDay);
  }

  async getTodaySponsored(dayKey: string): Promise<Question[]> {
    await latency();
    return sponsoredForDay(dayKey, APP_CONFIG.sponsoredPerDay);
  }

  async getQuestion(id: string): Promise<Question | null> {
    await latency(80);
    return this.allQuestions().find((q) => q.id === id) ?? null;
  }

  async getArchive(filter: ArchiveFilter, page: number, pageSize: number) {
    await latency();
    const items = this.archive().filter(
      (q) =>
        (!filter.categoryId || q.categoryId === filter.categoryId) &&
        (!filter.kind || q.kind === filter.kind) &&
        (!filter.origin || (q.origin ?? 'redazione') === filter.origin),
    );
    const start = page * pageSize;
    return { items: items.slice(start, start + pageSize), hasMore: start + pageSize < items.length };
  }

  async getMyVote(questionId: string) {
    return loadState().votes[questionId] ?? null;
  }

  async getMyVotes(ids: string[]) {
    const { votes } = loadState();
    return Object.fromEntries(ids.filter((id) => votes[id]).map((id) => [id, votes[id]]));
  }

  async castVote(questionId: string, optionId: string): Promise<VoteReceipt> {
    await latency(350);
    const q = this.allQuestions().find((x) => x.id === questionId);
    if (!q) throw new DomainError('QUESTION_NOT_FOUND', 'Domanda non trovata.');
    if (q.dayKey !== this.today()) throw new DomainError('QUESTION_CLOSED', 'Questa domanda è chiusa.');
    if (!q.options.some((o) => o.id === optionId)) throw new DomainError('INVALID_OPTION', 'Risposta non valida.');

    // Lettura e scrittura nello stesso passaggio sincrono = nessun doppio voto da doppio tocco.
    const s = loadState();
    if (s.account.type === 'azienda' && !BUSINESS_CONFIG.businessCanVote)
      throw new DomainError('NOT_ALLOWED', 'Gli account aziendali non votano, per non influenzare i risultati.');
    if (s.votes[questionId]) throw new DomainError('ALREADY_VOTED', 'Hai già risposto a questa domanda.');
    const receipt: VoteReceipt = { questionId, optionId, castAt: new Date().toISOString() };
    s.votes[questionId] = receipt;
    const day = this.today();
    if (!s.participationDays.includes(day)) s.participationDays.push(day);
    saveState(s);
    return receipt;
  }

  async getResults(questionId: string): Promise<QuestionResults> {
    await latency(220);
    const q = this.allQuestions().find((x) => x.id === questionId);
    if (!q) throw new DomainError('QUESTION_NOT_FOUND', 'Domanda non trovata.');
    const s = loadState();
    const mine = s.votes[questionId];
    const isToday = q.dayKey === this.today();
    // I risultati di oggi si vedono dopo il voto; le aziende (che non votano) li vedono comunque.
    if (isToday && !mine && s.account.type !== 'azienda') throw new DomainError('NOT_ALLOWED', 'Rispondi per scoprire i risultati.');
    return buildResults(q, isToday, mine, s.profile, s.demoVotesCleared);
  }

  /* ---------------- Profilo e livelli ---------------- */

  async getProfile() {
    return loadState().profile;
  }

  async updateProfile(patch: Partial<Profile>) {
    const s = loadState();
    s.profile = { ...s.profile, ...patch };
    saveState(s);
    return s.profile;
  }

  async getParticipation(): Promise<Participation> {
    const s = loadState();
    const sorted = [...s.participationDays].sort();
    return {
      days: sorted.length + s.simulatedDays,
      answers: Object.keys(s.votes).length + s.simulatedDays * 3,
      lastDayKey: sorted[sorted.length - 1],
    };
  }

  /* ---------------- Serie, punti e condivisioni ---------------- */

  async getActivityStats(): Promise<ActivityStats> {
    const s = loadState();
    const all = this.allQuestions();
    const kindOf = (id: string) => all.find((q) => q.id === id)?.kind;
    const votes = Object.values(s.votes);
    return {
      voteDays: [...new Set(votes.map((v) => dayKeyOf(new Date(v.castAt))))].sort(),
      answers: votes.length,
      shares: s.shares.length,
      generationsAnswers: votes.filter((v) => kindOf(v.questionId) === 'generazioni').length,
      profileComplete: !!(s.profile.region && s.profile.ageBand),
    };
  }

  async recordShare(questionId: string, channel: 'whatsapp' | 'altro') {
    const s = loadState();
    s.shares.push({ at: new Date().toISOString(), questionId, channel });
    saveState(s);
  }

  /* ---------------- Proposte dei cittadini ---------------- */

  async getMyProposals() {
    await latency(120);
    return [...loadState().proposals].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getRemainingProposals() {
    const s = loadState();
    if (s.account.type === 'azienda') return businessRemaining(s);
    const def = levelForDays(s.participationDays.length + s.simulatedDays);
    if (def.quotaPeriod === 'none') return 0;
    const today = this.today();
    const since = def.quotaPeriod === 'day' ? today : shiftDayKey(today, -6);
    const used = s.proposals.filter((p) => dayKeyOf(new Date(p.createdAt)) >= since).length;
    return Math.max(0, def.proposalQuota - used);
  }

  async submitProposal(draft: ProposalDraft): Promise<Proposal> {
    await latency(400);
    const errors = validateProposal(draft);
    if (Object.keys(errors).length) throw new DomainError('VALIDATION', Object.values(errors)[0]);
    if (loadState().account.type === 'azienda') throw new DomainError('NOT_ALLOWED', 'Le aziende inviano sondaggi dalla propria area.');
    if ((await this.getRemainingProposals()) <= 0) throw new DomainError('QUOTA_EXCEEDED', 'Hai esaurito le proposte disponibili per questo periodo.');
    const s = loadState();
    const p: Proposal = {
      id: `prop-${Date.now().toString(36)}`,
      text: draft.text.trim(),
      optionA: draft.optionA.trim(),
      optionB: draft.optionB.trim(),
      categoryId: draft.categoryId,
      targetAgeBand: draft.targetAgeBand as Proposal['targetAgeBand'],
      status: 'inviata',
      createdAt: new Date().toISOString(),
    };
    s.proposals.push(p);
    saveState(s);
    return p;
  }

  /* ---------------- Account aziendali ---------------- */

  async getAccount() {
    return loadState().account;
  }

  async registerBusiness(draft: BusinessRegistrationDraft) {
    await latency(500);
    const s = loadState();
    const acc = registerBusiness(s, draft);
    saveState(s);
    return acc;
  }

  async getBusinessPolls() {
    await latency(120);
    return [...loadState().businessPolls].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getBusinessRemaining() {
    return businessRemaining(loadState());
  }

  async submitBusinessPoll(draft: BusinessPollDraft) {
    await latency(450);
    const s = loadState();
    const poll = submitBusinessPoll(s, draft);
    saveState(s);
    return poll;
  }

  async getBusinessPollReport(pollId: string) {
    await latency(250);
    const s = loadState();
    const poll = s.businessPolls.find((p) => p.id === pollId);
    if (!poll) throw new DomainError('QUESTION_NOT_FOUND', 'Sondaggio non trovato.');
    const question = s.published.find((q) => q.id === `pub-${pollId}`);
    if (!question) throw new DomainError('NOT_ALLOWED', 'Il report è disponibile dopo la pubblicazione del sondaggio.');
    return { poll, question, results: buildResults(question, false, undefined, s.profile, s.demoVotesCleared) };
  }

  /* ---------------- Area proprietario ---------------- */

  async getOwnerMetrics() {
    await latency(200);
    return ownerMetrics(loadState());
  }

  async getPendingReview() {
    await latency(150);
    return pendingReview(loadState());
  }

  async moderate(item: ModerationTarget, action: 'approva' | 'rifiuta') {
    await latency(200);
    const s = loadState();
    moderate(s, item, action);
    saveState(s);
  }

  async resetDemoVotes() {
    await latency(300);
    const s = loadState();
    const n = resetDemoVotes(s);
    saveState(s);
    return n;
  }

  async resetLocalData() {
    clearState();
  }

  /* ---------------- Strumenti solo demo ---------------- */

  async demoAddSimulatedDays(n: number) {
    const s = loadState();
    s.simulatedDays = Math.max(0, s.simulatedDays + n);
    saveState(s);
  }

  /** Simula la redazione: ogni proposta/sondaggio avanza di uno stato. */
  async demoAdvanceModeration() {
    const s = loadState();
    advanceAll(s);
    saveState(s);
  }

  /** Simula l'esito della verifica dell'azienda (in Fase 2: VIES + controllo redazione). */
  async demoSetVerification(v: 'verificata' | 'respinta' | 'in_verifica') {
    const s = loadState();
    if (s.account.business) s.account.business.verification = v;
    saveState(s);
  }

  /** Sposta indietro l'inizio della prova (per vedere la scadenza) o simula un pagamento. */
  async demoSetSubscription(mode: 'fine-prova' | 'paga-mese' | 'reset') {
    const s = loadState();
    const b = s.account.business;
    if (!b) return;
    const DAY = 86_400_000;
    if (mode === 'fine-prova') b.subscription = { trialStartedAt: new Date(Date.now() - (BUSINESS_CONFIG.trialDays + 1) * DAY).toISOString() };
    if (mode === 'paga-mese') b.subscription = { ...b.subscription, paidUntil: new Date(Date.now() + 30 * DAY).toISOString() };
    if (mode === 'reset') b.subscription = { trialStartedAt: new Date().toISOString() };
    saveState(s);
  }

  /** Torna a un account da cittadino (mantiene voti e livello). */
  async demoBecomeCitizen() {
    const s = loadState();
    s.account = { type: 'cittadino' };
    saveState(s);
  }
}
