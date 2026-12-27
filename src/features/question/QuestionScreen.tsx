import { useEffect, useState } from 'react';
import { useRouter } from '@/app/router';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { repository } from '@/data';
import { levelForDays } from '@/domain/levels';
import { DomainError } from '@/domain/types';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { BUSINESS_CONFIG } from '@/config/business';
import { CategoryPill } from '../shared/CategoryPill';
import { OriginBadge } from '../shared/OriginBadge';
import { SponsorBanner } from '../shared/SponsorBanner';
import { OptionCard } from './OptionCard';
import styles from './QuestionScreen.module.css';

/**
 * Schermate 3, 8 e 9 — Domanda (normale, sponsorizzata sulle abitudini, confronto prodotti).
 * Stesso componente: cambiano solo la fascia sponsor e la nota sotto le risposte.
 */
export function QuestionScreen({ id }: { id: string }) {
  const { go } = useRouter();
  const { todayKey, online, participation, refreshParticipation, toast, isBusiness } = useAppState();
  const canVote = !isBusiness || BUSINESS_CONFIG.businessCanVote;
  const [selected, setSelected] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const data = useAsync(async () => {
    const [q, vote, today, sponsored] = await Promise.all([
      repository.getQuestion(id),
      repository.getMyVote(id),
      repository.getTodayQuestions(todayKey),
      repository.getTodaySponsored(todayKey),
    ]);
    return { q, vote, today, sponsored };
  }, [id, todayKey]);

  // Già votata o chiusa → si va direttamente ai risultati.
  useEffect(() => {
    const d = data.data;
    if (d?.q && (d.vote || d.q.dayKey !== todayKey)) go({ name: 'risultati', param: id }, { replace: true });
  }, [data.data, id, todayKey, go]);

  if (data.loading && !data.data) {
    return (
      <>
        <AppHeader backTo={{ name: 'oggi' }} subtitle="Caricamento…" />
        <Screen withNav={false}>
          <div className={styles.loading}>
            <Skeleton height={28} width={140} />
            <Skeleton height={70} />
            <div className={styles.loadingGrid}>
              <Skeleton height={190} radius={20} />
              <Skeleton height={190} radius={20} />
            </div>
          </div>
        </Screen>
      </>
    );
  }

  const q = data.data?.q;
  if (data.error || !q) {
    return (
      <>
        <AppHeader backTo={{ name: 'oggi' }} />
        <Screen withNav={false}>
          <StateMessage icon="info" title="Domanda non disponibile" action={<Button onClick={() => go({ name: 'oggi' })}>Torna a oggi</Button>}>
            Potrebbe essere stata rimossa o il collegamento non è corretto.
          </StateMessage>
        </Screen>
      </>
    );
  }

  const today = data.data!.today;
  const index = today.findIndex((x) => x.id === q.id);

  const confirm = async () => {
    if (!selected || sending) return;
    setSending(true);
    try {
      const before = levelForDays(participation.days);
      await repository.castVote(q.id, selected);
      const after = await repository.getParticipation();
      await refreshParticipation();
      const lvl = levelForDays(after.days);
      toast(lvl.level > before.level ? `Nuovo livello: ${lvl.name}! 🎉` : 'Risposta registrata. Grazie!', 'success');
      go({ name: 'risultati', param: q.id }, { replace: true });
    } catch (e) {
      if (e instanceof DomainError && e.code === 'ALREADY_VOTED') {
        go({ name: 'risultati', param: q.id }, { replace: true });
        return;
      }
      toast(e instanceof DomainError ? e.message : 'Qualcosa è andato storto. Riprova.', 'error');
      setSending(false);
    }
  };

  const skip = () => {
    const next = index >= 0 ? today.slice(index + 1)[0] : undefined;
    go(next ? { name: 'domanda', param: next.id } : { name: 'oggi' });
  };
  const subtitle =
    q.kind === 'sponsorizzata' ? 'Sondaggio aziendale' : index >= 0 ? (today.length > 1 ? `Domanda ${index + 1} di ${today.length}` : 'Domanda di oggi') : undefined;

  return (
    <>
      <AppHeader backTo={{ name: 'oggi' }} subtitle={subtitle} />
      <Screen withNav={false} className={styles.screen}>
        {q.kind === 'sponsorizzata' && q.sponsor ? (
          <SponsorBanner sponsor={q.sponsor} />
        ) : (
          <div className={styles.pill}>
            <CategoryPill q={q} />
            <OriginBadge q={q} />
          </div>
        )}

        <h2 className={styles.text}>{q.text}</h2>

        <div className={styles.options} role="radiogroup" aria-label="Scegli la tua risposta">
          {q.options.map((o, i) => (
            <OptionCard key={o.id} option={o} letter={i === 0 ? 'A' : 'B'} selected={selected === o.id} disabled={sending} onSelect={() => setSelected(o.id)} />
          ))}
        </div>

        {q.note && <p className={styles.note}>{q.note}</p>}

        {!canVote ? (
          <div className={styles.footer}>
            <p className={styles.bizNote}>Gli account aziendali non votano, per non influenzare i risultati dei cittadini. Puoi consultare i risultati in tempo reale.</p>
            <Button block onClick={() => go({ name: 'risultati', param: q.id })}>
              Vedi i risultati
            </Button>
          </div>
        ) : (
        <div className={styles.footer}>
          <Button block onClick={confirm} disabled={!selected || !online} loading={sending} className={!selected ? styles.idle : ''}>
            Conferma la tua risposta
          </Button>
          <p className={styles.hint}>{online ? 'Una volta confermato, il voto non si può modificare.' : 'Sei offline: potrai confermare appena torna la connessione.'}</p>
          <Button variant="ghost" block onClick={skip} disabled={sending}>
            Salta per ora
          </Button>
        </div>
        )}
      </Screen>
    </>
  );
}
