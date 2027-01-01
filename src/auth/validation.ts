/** Regole di email e password (ripetute lato server). */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizeEmail = (e: string) => e.trim().toLowerCase();

export function emailError(email: string): string | null {
  return EMAIL.test(normalizeEmail(email)) ? null : 'Inserisci un’email valida (es. nome@esempio.it).';
}

export const PASSWORD_MIN = 8;

export function passwordError(pw: string): string | null {
  if (pw.length < PASSWORD_MIN) return `Almeno ${PASSWORD_MIN} caratteri.`;
  if (!/[a-zA-Z]/.test(pw) || !/\d/.test(pw)) return 'Usa almeno una lettera e un numero.';
  if (/^(password|12345678|qwerty)/i.test(pw)) return 'Password troppo facile da indovinare.';
  return null;
}

/** 0 = debole … 3 = forte (solo indicazione visiva). */
export function passwordStrength(pw: string): 0 | 1 | 2 | 3 {
  if (passwordError(pw)) return 0;
  let score = 1;
  if (pw.length >= 12) score++;
  if (/[^a-zA-Z0-9]/.test(pw) || (/[a-z]/.test(pw) && /[A-Z]/.test(pw))) score++;
  return Math.min(3, score) as 1 | 2 | 3;
}

export const STRENGTH_LABEL = ['Troppo debole', 'Sufficiente', 'Buona', 'Ottima'] as const;

export function nameError(name: string): string | null {
  const n = name.trim();
  if (!n) return null; // facoltativo
  if (n.length < 2) return 'Almeno 2 caratteri.';
  if (n.length > 30) return 'Massimo 30 caratteri.';
  return null;
}
