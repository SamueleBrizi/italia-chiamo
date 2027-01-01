import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from '@/app/router';
import { BrandMark } from '@/components/brand/BrandMark';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { BUSINESS_CONFIG, SECTORS } from '@/config/business';
import { repository } from '@/data';
import { validateBusinessRegistration, type BusinessRegistrationDraft } from '@/domain/accounts';
import { formatEuro } from '@/domain/billing';
import { checkItalianVat } from '@/domain/vat';
import { useAppState } from '@/state/AppState';
import { useAuth } from '@/state/AuthContext';
import { passwordError } from '@/auth/validation';
import { PasswordField } from '@/features/auth/PasswordField';
import ui from '../shared/ui.module.css';
import { VerificationSteps } from './VerificationSteps';
import styles from './BusinessRegisterScreen.module.css';

const COLORS = ['#3B2416', '#1D4F9C', '#B0262F', '#2E7D32', '#5B2A86', '#0F5F6B', '#17212B', '#C46A1A'];

const EMPTY: BusinessRegistrationDraft = {
  companyName: '',
  vatNumber: '',
  sector: '',
  city: '',
  email: '',
  website: '',
  contactName: '',
  brandColor: COLORS[0],
  authorized: false,
};

/** Registrazione di un'azienda o attività: dati, controllo P.IVA, avvio verifica e prova gratuita. */
export function BusinessRegisterScreen() {
  const { go } = useRouter();
  const { updateProfile, startSession, refreshAccount, toast } = useAppState();
  const [d, setD] = useState<BusinessRegistrationDraft>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const { user, signUp } = useAuth();
  const [password, setPassword] = useState('');
  const pwError = user ? null : passwordError(password);

  const vat = useMemo(() => checkItalianVat(d.vatNumber), [d.vatNumber]);
  const errors = validateBusinessRegistration(d, vat.ok ? undefined : vat.reason);
  const show = (k: keyof BusinessRegistrationDraft) => (touched ? errors[k] : undefined);
  const set = (k: keyof BusinessRegistrationDraft) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (Object.keys(errors).length || pwError) {
      toast('Controlla i campi evidenziati.', 'error');
      return;
    }
    setSending(true);
    try {
      // 1) account di accesso dell'azienda (email del referente), se non sei già dentro
      if (!user) {
        const r = await signUp({ email: d.email, password, name: d.contactName });
        if (r.needsEmailConfirmation) {
          toast('Ti abbiamo inviato un’email: conferma l’account, accedi e completa la registrazione dell’azienda.', 'info');
          setSending(false);
          return;
        }
      }
      // 2) dati dell'azienda, in verifica
      await repository.registerBusiness(d);
      await updateProfile({ adultConfirmed: true, onboarded: true });
      await refreshAccount();
      startSession();
      toast('Registrazione inviata: verifica in corso.', 'success');
      go({ name: 'azienda' }, { replace: true });
    } catch (err) {
      toast(err instanceof Error && err.message ? err.message : 'Registrazione non riuscita. Riprova.', 'error');
      setSending(false);
    }
  };

  return (
    <>
      <AppHeader backTo={{ name: 'benvenuto' }} title="Registra la tua azienda" />
      <Screen withNav={false}>
        <div className={styles.offer}>
          <span className={styles.offerIcon}>
            <Icon name="megaphone" size={24} />
          </span>
          <span>
            <b>Primo mese gratis</b>
            <small>
              poi {formatEuro(BUSINESS_CONFIG.monthlyPriceEur)} al mese · {BUSINESS_CONFIG.pollsPerDay} sondaggi al giorno · livello massimo
            </small>
          </span>
        </div>

        <form className={ui.form} onSubmit={submit} noValidate>
          <h2 className={ui.sectionTitle}>Dati dell’azienda</h2>
          <div className={ui.field}>
            <label htmlFor="b-name">Ragione sociale o nome dell’attività</label>
            <input id="b-name" className={ui.input} value={d.companyName} onChange={set('companyName')} aria-invalid={!!show('companyName')} autoComplete="organization" />
            {show('companyName') && <span className={ui.err}>{show('companyName')}</span>}
          </div>

          <div className={ui.field}>
            <label htmlFor="b-vat">Partita IVA</label>
            <input id="b-vat" className={ui.input} inputMode="numeric" maxLength={16} placeholder="11 cifre" value={d.vatNumber} onChange={set('vatNumber')} aria-invalid={!!show('vatNumber')} />
            {d.vatNumber.length >= 11 && vat.ok && (
              <span className={styles.ok}>
                <Icon name="check" size={14} strokeWidth={3} /> Formato corretto. L’esistenza verrà verificata nei registri ufficiali.
              </span>
            )}
            {(show('vatNumber') || (d.vatNumber.length >= 11 && !vat.ok)) && <span className={ui.err}>{vat.ok ? show('vatNumber') : vat.reason}</span>}
          </div>

          <div className={ui.row2}>
            <div className={ui.field}>
              <label htmlFor="b-sector">Settore</label>
              <select id="b-sector" className={ui.input} value={d.sector} onChange={set('sector')} aria-invalid={!!show('sector')}>
                <option value="">Scegli…</option>
                {SECTORS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {show('sector') && <span className={ui.err}>{show('sector')}</span>}
            </div>
            <div className={ui.field}>
              <label htmlFor="b-city">Città della sede</label>
              <input id="b-city" className={ui.input} value={d.city} onChange={set('city')} aria-invalid={!!show('city')} autoComplete="address-level2" />
              {show('city') && <span className={ui.err}>{show('city')}</span>}
            </div>
          </div>

          <h2 className={ui.sectionTitle}>Referente</h2>
          <div className={ui.field}>
            <label htmlFor="b-contact">Nome e cognome</label>
            <input id="b-contact" className={ui.input} value={d.contactName} onChange={set('contactName')} aria-invalid={!!show('contactName')} autoComplete="name" />
            {show('contactName') && <span className={ui.err}>{show('contactName')}</span>}
          </div>
          <div className={ui.row2}>
            <div className={ui.field}>
              <label htmlFor="b-email">Email aziendale</label>
              <input id="b-email" type="email" className={ui.input} value={d.email} onChange={set('email')} aria-invalid={!!show('email')} autoComplete="email" />
              {show('email') && <span className={ui.err}>{show('email')}</span>}
            </div>
            <div className={ui.field}>
              <label htmlFor="b-web">
                Sito web <span className={ui.help}>(facoltativo)</span>
              </label>
              <input id="b-web" className={ui.input} value={d.website} onChange={set('website')} aria-invalid={!!show('website')} placeholder="www.esempio.it" />
              {show('website') && <span className={ui.err}>{show('website')}</span>}
            </div>
          </div>
          <p className={ui.help}>Un’email con il dominio del sito aziendale velocizza la verifica.</p>
          {user ? (
            <p className={ui.help}>Userai il tuo account attuale ({user.email}) per accedere all’area aziendale.</p>
          ) : (
            <PasswordField label="Password per accedere (almeno 8 caratteri, lettere e numeri)" value={password} onChange={setPassword} autoComplete="new-password" showStrength error={touched ? (pwError ?? undefined) : undefined} />
          )}

          <fieldset className={ui.field}>
            <legend>Colore del marchio</legend>
            <div className={styles.colors}>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`${styles.swatch} ${d.brandColor === c ? styles.swatchOn : ''}`}
                  style={{ background: c }}
                  aria-label={`Colore ${c}`}
                  aria-pressed={d.brandColor === c}
                  onClick={() => setD({ ...d, brandColor: c })}
                />
              ))}
            </div>
            <div className={styles.preview}>
              Anteprima: <BrandMark sponsor={{ name: d.companyName.trim() || 'La tua azienda', color: d.brandColor, isFictional: false }} size="sm" />
            </div>
          </fieldset>

          <label className={styles.check}>
            <input type="checkbox" checked={d.authorized} onChange={(e) => setD({ ...d, authorized: e.target.checked })} />
            <span>Dichiaro di essere il legale rappresentante o di essere autorizzato a registrare l’azienda, e che i dati inseriti sono veri.</span>
          </label>
          {show('authorized') && <span className={ui.err}>{show('authorized')}</span>}

          <Card>
            <h3 className={styles.vTitle}>Come verifichiamo l’azienda</h3>
            <VerificationSteps />
          </Card>

          <Button type="submit" block loading={sending}>
            Registra l’azienda e inizia la prova gratuita
          </Button>
          <p className={ui.help}>Nessun pagamento richiesto ora. Alla fine del mese gratuito potrai scegliere se attivare l’abbonamento.</p>
        </form>
      </Screen>
    </>
  );
}
