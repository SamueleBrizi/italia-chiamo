import { useRouter, type RouteName } from '@/app/router';
import { Icon, type IconName } from '@/components/ui/Icon';
import { useAppState } from '@/state/AppState';
import styles from './BottomNav.module.css';

/** Le 5 sezioni principali. Per aggiungerne/toglierne una, modificare questo array. */
const CITIZEN_ITEMS: { route: RouteName; label: string; icon: IconName; match: RouteName[] }[] = [
  { route: 'oggi', label: 'Home', icon: 'home', match: ['oggi', 'domanda', 'generazioni'] },
  { route: 'archivio', label: 'Risultati', icon: 'chart', match: ['archivio', 'risultati'] },
  { route: 'proponi', label: 'Proponi', icon: 'plusSquare', match: ['proponi'] },
  { route: 'livello', label: 'Livello', icon: 'trophy', match: ['livello'] },
  { route: 'profilo', label: 'Profilo', icon: 'profile', match: ['profilo'] },
];

/** Per le aziende la scheda "Proponi" diventa "Azienda" (area sondaggi e report). */
const BUSINESS_ITEMS = CITIZEN_ITEMS.map((it) =>
  it.route === 'proponi' ? { route: 'azienda' as RouteName, label: 'Azienda', icon: 'briefcase' as IconName, match: ['azienda'] as RouteName[] } : it,
);

export function BottomNav() {
  const { route, go } = useRouter();
  const { isBusiness } = useAppState();
  const ITEMS = isBusiness ? BUSINESS_ITEMS : CITIZEN_ITEMS;
  return (
    <nav className={styles.nav} aria-label="Navigazione principale">
      <ul>
        {ITEMS.map((it) => {
          const active = it.match.includes(route.name);
          return (
            <li key={it.route}>
              <button
                type="button"
                className={`${styles.item} ${active ? styles.active : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => go({ name: it.route })}
              >
                <span className={styles.icon}>
                  <Icon name={it.icon} size={24} strokeWidth={active ? 2.2 : 1.8} />
                </span>
                <span className={styles.label}>{it.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
