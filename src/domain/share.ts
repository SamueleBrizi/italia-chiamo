import { APP_CONFIG } from '@/config/appConfig';

/**
 * Testo pronto per WhatsApp. Nessun dato personale: solo la domanda, la tua
 * risposta (se vuoi condividerla) e le percentuali nazionali.
 */
export function shareMessage(question: string, labels: [string, string], pct: [number, number], mine?: string): string {
  const lines = ['🇮🇹 *ITALIA CHIAMÒ*', `«${question}»`, ''];
  if (mine) lines.push(`Io ho risposto: *${mine}*`);
  lines.push(`L’Italia: ${labels[0]} ${pct[0]}% · ${labels[1]} ${pct[1]}%`, '', `E tu, cosa rispondi? 👉 ${APP_CONFIG.publicUrl}`);
  return lines.join('\n');
}

/** Link che apre WhatsApp con il messaggio già scritto (l'utente sceglie a chi mandarlo). */
export const whatsappUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
