import { useEffect, useState } from 'react';
import { useRouter } from '@/app/router';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { CATEGORIES } from '@/config/categories';
import { repository } from '@/data';
import { formatMonth } from '@/domain/dates';
import type { ArchiveFilter, Question } from '@/domain/types';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { ArchiveItem } from './ArchiveItem';
import styles from './ArchiveScreen.module.css';

const PAGE = 8;

/** Filtri disponibili: il parametro nell'URL (#archivio-<id>) seleziona il filtro. */
const FILTERS: { id: string; label: string; filter: ArchiveFilter }[] = [
  { id: 'tutte', label: 'Tutte', filter: {} },
  { id: 'generazioni', label: 'Le generazioni si chiamano', filter: { kind: 'generazioni' } },
  { id: 'community', label: 'Proposte dei cittadini', filter: { origin: 'community' } },
  { id: 'aziende', label: 'Sondaggi aziendali', filter: { kind: 'sponsorizzata' } },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, filter: { categoryId: c.id } })),
];

export function ArchiveScreen({ param }: { param?: string }) {
  const { go } = useRouter();
  const { todayKey } = useAppState();
  const active = FILTERS.find((f) => f.id === param) ?? FILTERS[0];
  const [items, setItems] = useState<Question[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const first = useAsync(() => repository.getArchive(active.filter, 0, PAGE), [active.id, todayKey]);
  const today = useAsync(() => repository.getTodayQuestions(todayKey), [todayKey]);

  useEffect(() => setItems([]), [active.id]);

  useEffect(() => {
    if (first.data) {
      setItems(first.data.items);
      setHasMore(first.data.hasMore);
      setPage(0);
    }
  }, [first.data]);

  const loadMore = async () => {
    setLoadingMore(true);
    const next = await repository.getArchive(active.filter, page + 1, PAGE);
    setItems((x) => [...x, ...next.items]);
    setHasMore(next.hasMore);
    setPage((p) => p + 1);
    setLoadingMore(false);
  };

  // Raggruppamento per mese.
  const groups: { month: string; items: Question[] }[] = [];
  for (const q of items) {
    const m = formatMonth(q.dayKey);
    const g = groups[groups.length - 1];
    if (g && g.month === m) g.items.push(q);
    else groups.push({ month: m, items: [q] });
  }

  const showToday = active.id === 'tutte' && today.data && today.data.length > 0;

  return (
    <>
    <AppHeader title="Risultati" />
    <Screen>
      <p className={styles.intro0}>Le domande passate e come ha risposto l'Italia.</p>

      <div className={styles.filters} role="toolbar" aria-label="Filtra l'archivio">
        {FILTERS.map((f) => (
          <Chip key={f.id} active={f.id === active.id} onClick={() => go({ name: 'archivio', param: f.id === 'tutte' ? undefined : f.id }, { replace: true })}>
            {f.label}
          </Chip>
        ))}
      </div>

      {active.id === 'generazioni' && (
        <div className={styles.intro}>
          <b>Le generazioni si chiamano</b> — una generazione propone una domanda pensata per un'altra. Confronta le risposte per fascia d'età.
        </div>
      )}
      {active.id === 'aziende' && (
        <div className={styles.intro}>
          I sondaggi aziendali arrivano da aziende verificate e sono sempre segnalati come <b>Pubblicità</b>. Le aziende ricevono solo dati aggregati, mai dati personali.
        </div>
      )}
      {active.id === 'community' && (
        <div className={styles.intro}>
          Domande proposte dai cittadini, approvate e pubblicate dalla redazione. Dell’autore mostriamo solo il livello, mai il nome.
        </div>
      )}

      {showToday && (
        <section className={styles.group}>
          <h2 className={styles.month}>Oggi</h2>
          <div className={styles.list}>
            {today.data!.map((q) => (
              <ArchiveItem key={q.id} q={q} isToday />
            ))}
          </div>
        </section>
      )}

      {first.loading && items.length === 0 && (
        <div className={styles.list}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={150} radius={22} />
          ))}
        </div>
      )}

      {first.error && (
        <StateMessage icon="refresh" title="Archivio non disponibile" action={<Button variant="secondary" onClick={first.reload}>Riprova</Button>} />
      )}

      {!first.loading && !first.error && items.length === 0 && (
        <StateMessage icon="archive" title="Nessuna domanda qui">
          Non ci sono ancora domande in questa sezione.
        </StateMessage>
      )}

      {groups.map((g) => (
        <section key={g.month} className={styles.group}>
          <h2 className={styles.month}>{g.month}</h2>
          <div className={styles.list}>
            {g.items.map((q) => (
              <ArchiveItem key={q.id} q={q} />
            ))}
          </div>
        </section>
      ))}

      {hasMore && (
        <div className={styles.more}>
          <Button variant="secondary" block onClick={loadMore} loading={loadingMore}>
            Mostra altre domande
          </Button>
        </div>
      )}
    </Screen>
    </>
  );
}
