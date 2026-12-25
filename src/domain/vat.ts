/**
 * CONTROLLO FORMALE DELLA PARTITA IVA ITALIANA
 * Verifica lunghezza, codice ufficio e cifra di controllo (algoritmo ufficiale).
 * ATTENZIONE: un numero formalmente valido non prova che l'azienda esista.
 * L'esistenza si verifica lato server (VIES / Agenzia delle Entrate) e con
 * il controllo della redazione: vedi docs/AZIENDE.md.
 */
export function normalizeVat(raw: string): string {
  return raw.replace(/\s+/g, '').replace(/^IT/i, '');
}

export function vatCheckDigit(first10: string): number {
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    let d = Number(first10[i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return (10 - (sum % 10)) % 10;
}

export type VatCheck = { ok: true; vat: string } | { ok: false; reason: string };

export function checkItalianVat(raw: string): VatCheck {
  const vat = normalizeVat(raw);
  if (!/^\d{11}$/.test(vat)) return { ok: false, reason: 'La partita IVA deve avere 11 cifre.' };
  if (/^0{11}$/.test(vat)) return { ok: false, reason: 'Partita IVA non valida.' };
  const office = Number(vat.slice(7, 10));
  const officeOk = (office >= 1 && office <= 100) || office === 120 || office === 121 || office === 888 || office === 999;
  if (!officeOk) return { ok: false, reason: 'Codice ufficio della partita IVA non valido.' };
  if (vatCheckDigit(vat.slice(0, 10)) !== Number(vat[10])) return { ok: false, reason: 'La cifra di controllo non corrisponde: controlla il numero.' };
  return { ok: true, vat };
}
