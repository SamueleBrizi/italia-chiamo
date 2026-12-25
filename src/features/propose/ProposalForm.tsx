import type { ChangeEvent, FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { APP_CONFIG } from '@/config/appConfig';
import { CATEGORIES } from '@/config/categories';
import { AGE_BANDS } from '@/config/geography';
import { repository } from '@/data';
import { validateProposal, type ProposalDraft } from '@/domain/proposals';
import { DomainError } from '@/domain/types';
import { useAppState } from '@/state/AppState';
import styles from './ProposalForm.module.css';

const EMPTY: ProposalDraft = { text: '', optionA: '', optionB: '', categoryId: '', targetAgeBand: '' };

export function ProposalForm({ onSubmitted }: { onSubmitted: () => void }) {
  const { toast } = useAppState();
  const [d, setD] = useState<ProposalDraft>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const errors = validateProposal(d);
  const show = (k: string) => (touched ? errors[k] : undefined);
  const set = (k: keyof ProposalDraft) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (Object.keys(errors).length) return;
    setSending(true);
    try {
      await repository.submitProposal(d);
      toast('Proposta inviata alla redazione. Grazie!', 'success');
      setD(EMPTY);
      setTouched(false);
      onSubmitted();
    } catch (err) {
      toast(err instanceof DomainError ? err.message : 'Invio non riuscito. Riprova.', 'error');
    } finally {
      setSending(false);
    }
  };

  const len = d.text.trim().length;

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={submit} noValidate>
        <div className={styles.field}>
          <label htmlFor="p-text" className={styles.big}>Scrivi la tua domanda</label>
          <textarea
            id="p-text"
            rows={3}
            maxLength={APP_CONFIG.maxQuestionLength + 20}
            placeholder="Es. Secondo te, la tecnologia ci rende più liberi o più dipendenti?"
            value={d.text}
            onChange={set('text')}
            aria-invalid={!!show('text')}
            aria-describedby="p-text-help"
          />
          <div className={styles.help} id="p-text-help">
            <span className={styles.err}>{show('text')}</span>
            <span className={len > APP_CONFIG.maxQuestionLength ? styles.over : ''}>
              {len}/{APP_CONFIG.maxQuestionLength}
            </span>
          </div>
        </div>

        <div className={styles.pair}>
          <div className={styles.field}>
            <label htmlFor="p-a">Risposta A</label>
            <input id="p-a" maxLength={APP_CONFIG.maxAnswerLength} value={d.optionA} onChange={set('optionA')} aria-invalid={!!show('optionA')} />
            {show('optionA') && <span className={styles.err}>{show('optionA')}</span>}
          </div>
          <div className={styles.field}>
            <label htmlFor="p-b">Risposta B</label>
            <input id="p-b" maxLength={APP_CONFIG.maxAnswerLength} value={d.optionB} onChange={set('optionB')} aria-invalid={!!show('optionB')} />
            {show('optionB') && <span className={styles.err}>{show('optionB')}</span>}
          </div>
        </div>

        <fieldset className={styles.field}>
          <legend>Categoria</legend>
          <div className={styles.chips}>
            {CATEGORIES.map((c) => (
              <Chip key={c.id} active={d.categoryId === c.id} color={c.color} onClick={() => setD({ ...d, categoryId: c.id })}>
                {c.label}
              </Chip>
            ))}
          </div>
          {show('categoryId') && <span className={styles.err}>{show('categoryId')}</span>}
        </fieldset>

        <fieldset className={styles.field}>
          <legend className={styles.big}>
            A chi vuoi rivolgere la domanda? <span className={styles.opt}>(facoltativo)</span>
          </legend>
          <p className={styles.note}>Scegli una fascia d’età per la rubrica «Le generazioni si chiamano».</p>
          <div className={styles.chips}>
            <Chip active={!d.targetAgeBand} onClick={() => setD({ ...d, targetAgeBand: '' })}>
              {!d.targetAgeBand && '✓ '}A tutti
            </Chip>
            {AGE_BANDS.map((a) => (
              <Chip key={a.code} active={d.targetAgeBand === a.code} onClick={() => setD({ ...d, targetAgeBand: a.code })}>
                {d.targetAgeBand === a.code && '✓ '}
                {a.label}
              </Chip>
            ))}
          </div>
        </fieldset>

        <Button type="submit" block loading={sending}>
          Invia proposta
        </Button>
      </form>
    </div>
  );
}
