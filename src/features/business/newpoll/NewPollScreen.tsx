import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from '@/app/router';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { APP_CONFIG } from '@/config/appConfig';
import { CATEGORIES } from '@/config/categories';
import { AGE_BANDS } from '@/config/geography';
import { repository } from '@/data';
import { POLL_TYPES, validateBusinessPoll, type BusinessPollDraft } from '@/domain/businessPolls';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import { DomainError } from '@/domain/types';
import { useAppState } from '@/state/AppState';
import ui from '../shared/ui.module.css';
import { ImagePicker } from './ImagePicker';
import { PollPreview } from './PollPreview';
import styles from './NewPollScreen.module.css';

const tomorrow = () => shiftDayKey(dayKeyOf(), 1);

const empty = (): BusinessPollDraft => ({
  type: 'abitudini',
  text: '',
  optionA: '',
  optionB: '',
  captionA: '',
  captionB: '',
  categoryId: '',
  targetAgeBand: '',
  preferredDay: tomorrow(),
});

/** Nuovo sondaggio aziendale con anteprima dal vivo. */
export function NewPollScreen() {
  const { go } = useRouter();
  const { account, toast } = useAppState();
  const [d, setD] = useState<BusinessPollDraft>(empty);
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const b = account.business;
  if (!b) return null;

  const errors = validateBusinessPoll(d, tomorrow());
  const show = (k: string) => (touched ? errors[k] : undefined);
  const set = (k: keyof BusinessPollDraft) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value });
  const len = d.text.trim().length;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (Object.keys(errors).length) {
      toast('Controlla i campi evidenziati.', 'error');
      return;
    }
    setSending(true);
    try {
      await repository.submitBusinessPoll(d);
      toast('Sondaggio inviato alla redazione.', 'success');
      go({ name: 'azienda' }, { replace: true });
    } catch (err) {
      toast(err instanceof DomainError ? err.message : 'Invio non riuscito. Riprova.', 'error');
      setSending(false);
    }
  };

  return (
    <>
      <AppHeader backTo={{ name: 'azienda' }} title="Nuovo sondaggio" />
      <Screen>
        <form className={ui.form} onSubmit={submit} noValidate>
          <fieldset className={ui.field}>
            <legend>Tipo di sondaggio</legend>
            <div className={styles.types} role="radiogroup">
              {POLL_TYPES.map((t) => (
                <button key={t.id} type="button" role="radio" aria-checked={d.type === t.id} className={`${styles.type} ${d.type === t.id ? styles.typeOn : ''}`} onClick={() => setD({ ...d, type: t.id })}>
                  <b>{t.label}</b>
                  <small>{t.hint}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <div className={ui.field}>
            <label htmlFor="n-text">Domanda</label>
            <textarea id="n-text" rows={3} className={ui.input} value={d.text} onChange={set('text')} aria-invalid={!!show('text')} placeholder={d.type === 'prodotto' ? 'Es. Quale nuova confezione preferisci?' : 'Es. Quando compri il caffè per casa, cosa conta di più?'} />
            <div className={styles.count}>
              <span className={ui.err}>{show('text')}</span>
              <span className={len > APP_CONFIG.maxQuestionLength ? styles.over : ''}>
                {len}/{APP_CONFIG.maxQuestionLength}
              </span>
            </div>
          </div>

          {d.type === 'prodotto' && (
            <div className={styles.images}>
              <ImagePicker label="Prodotto A" value={d.imageA} onChange={(v) => setD({ ...d, imageA: v })} error={show('imageA')} />
              <ImagePicker label="Prodotto B" value={d.imageB} onChange={(v) => setD({ ...d, imageB: v })} error={show('imageB')} />
            </div>
          )}

          <div className={ui.row2}>
            <div className={ui.field}>
              <label htmlFor="n-a">Risposta A</label>
              <input id="n-a" className={ui.input} maxLength={40} value={d.optionA} onChange={set('optionA')} aria-invalid={!!show('optionA')} placeholder={d.type === 'prodotto' ? 'Confezione A' : ''} />
              {show('optionA') && <span className={ui.err}>{show('optionA')}</span>}
              {d.type === 'prodotto' && <input className={ui.input} maxLength={40} value={d.captionA} onChange={set('captionA')} placeholder="Descrizione breve (facoltativa)" aria-label="Descrizione A" />}
            </div>
            <div className={ui.field}>
              <label htmlFor="n-b">Risposta B</label>
              <input id="n-b" className={ui.input} maxLength={40} value={d.optionB} onChange={set('optionB')} aria-invalid={!!show('optionB')} placeholder={d.type === 'prodotto' ? 'Confezione B' : ''} />
              {show('optionB') && <span className={ui.err}>{show('optionB')}</span>}
              {d.type === 'prodotto' && <input className={ui.input} maxLength={40} value={d.captionB} onChange={set('captionB')} placeholder="Descrizione breve (facoltativa)" aria-label="Descrizione B" />}
            </div>
          </div>

          <fieldset className={ui.field}>
            <legend>Categoria</legend>
            <div className={ui.chips}>
              {CATEGORIES.map((c) => (
                <Chip key={c.id} active={d.categoryId === c.id} color={c.color} onClick={() => setD({ ...d, categoryId: c.id })}>
                  {c.label}
                </Chip>
              ))}
            </div>
            {show('categoryId') && <span className={ui.err}>{show('categoryId')}</span>}
          </fieldset>

          <fieldset className={ui.field}>
            <legend>
              Pubblico <span className={ui.help}>(facoltativo)</span>
            </legend>
            <div className={ui.chips}>
              <Chip active={!d.targetAgeBand} onClick={() => setD({ ...d, targetAgeBand: '' })}>
                Tutti
              </Chip>
              {AGE_BANDS.map((a) => (
                <Chip key={a.code} active={d.targetAgeBand === a.code} onClick={() => setD({ ...d, targetAgeBand: a.code })}>
                  {a.label}
                </Chip>
              ))}
            </div>
            <span className={ui.help}>Tutti possono rispondere; nel report la fascia scelta viene evidenziata.</span>
          </fieldset>

          <div className={ui.field}>
            <label htmlFor="n-day">Data preferita di pubblicazione</label>
            <input id="n-day" type="date" className={ui.input} min={tomorrow()} value={d.preferredDay} onChange={set('preferredDay')} aria-invalid={!!show('preferredDay')} />
            {show('preferredDay') && <span className={ui.err}>{show('preferredDay')}</span>}
          </div>

          <h2 className={ui.sectionTitle}>Anteprima</h2>
          <PollPreview d={d} business={b} />

          <Button type="submit" block loading={sending}>
            Invia alla redazione
          </Button>
          <p className={ui.help}>La redazione verifica che il sondaggio sia chiaro e rispettoso. Nessun dato personale dei cittadini viene mai condiviso.</p>
        </form>
      </Screen>
    </>
  );
}
