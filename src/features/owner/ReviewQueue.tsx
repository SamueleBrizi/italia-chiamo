import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { repository, type ModerationTarget } from '@/data';
import { POLL_TYPES } from '@/domain/businessPolls';
import { STATUS_LABEL } from '@/domain/proposals';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import styles from './ReviewQueue.module.css';

/** Coda di approvazione: aziende da verificare, sondaggi aziendali, proposte dei cittadini. */
export function ReviewQueue() {
  const { toast, refreshAccount } = useAppState();
  const data = useAsync(() => repository.getPendingReview(), []);
  const [busy, setBusy] = useState<string | null>(null);

  const act = async (key: string, item: ModerationTarget, action: 'approva' | 'rifiuta') => {
    setBusy(key);
    try {
      await repository.moderate(item, action);
      await refreshAccount();
      toast(action === 'approva' ? 'Approvato.' : 'Rifiutato.', action === 'approva' ? 'success' : 'info');
      data.reload();
    } finally {
      setBusy(null);
    }
  };

  if (data.loading && !data.data) return <Skeleton height={200} radius={22} />;
  const d = data.data!;
  const empty = d.businesses.length + d.polls.length + d.proposals.length === 0;
  if (empty) return <StateMessage icon="checkCircle" title="Niente da approvare">Quando arrivano aziende, sondaggi o proposte, li trovi qui.</StateMessage>;

  const Actions = ({ k, item, approveLabel = 'Approva e pubblica' }: { k: string; item: ModerationTarget; approveLabel?: string }) => (
    <div className={styles.actions}>
      <Button loading={busy === `${k}-ok`} disabled={!!busy} onClick={() => act(`${k}-ok`, item, 'approva')}>
        {approveLabel}
      </Button>
      <Button variant="secondary" loading={busy === `${k}-no`} disabled={!!busy} onClick={() => act(`${k}-no`, item, 'rifiuta')}>
        Rifiuta
      </Button>
    </div>
  );

  return (
    <div className={styles.stack}>
      {d.businesses.map((b) => (
        <Card key={b.vatNumber} className={styles.item}>
          <div className={styles.top}>
            <Badge tone="progress">Azienda da verificare</Badge>
          </div>
          <b>{b.companyName}</b>
          <p className={styles.meta}>
            P.IVA {b.vatNumber} · {b.sector} · {b.city}
            <br />
            Referente: {b.contactName} · {b.email}
            {b.website && <> · {b.website}</>}
          </p>
          <p className={styles.check}>Prima di approvare: controlla la P.IVA su VIES (ec.europa.eu/taxation_customs/vies) e che la ragione sociale corrisponda.</p>
          <Actions k={`b-${b.vatNumber}`} item={{ type: 'azienda' }} approveLabel="Verifica azienda" />
        </Card>
      ))}
      {d.polls.map((p) => (
        <Card key={p.id} className={styles.item}>
          <div className={styles.top}>
            <Badge tone="ad">Sondaggio aziendale</Badge>
            <span className={styles.status}>{STATUS_LABEL[p.status]}</span>
          </div>
          <b>{p.text}</b>
          <p className={styles.meta}>
            {p.companyName} · {POLL_TYPES.find((t) => t.id === p.type)?.label} · A: {p.optionA} · B: {p.optionB}
          </p>
          <Actions k={p.id} item={{ type: 'sondaggio', id: p.id }} />
        </Card>
      ))}
      {d.proposals.map((p) => (
        <Card key={p.id} className={styles.item}>
          <div className={styles.top}>
            <Badge tone="neutral">Proposta di un cittadino</Badge>
            <span className={styles.status}>{STATUS_LABEL[p.status]}</span>
          </div>
          <b>{p.text}</b>
          <p className={styles.meta}>
            A: {p.optionA} · B: {p.optionB}
          </p>
          <Actions k={p.id} item={{ type: 'proposta', id: p.id }} />
        </Card>
      ))}
    </div>
  );
}
