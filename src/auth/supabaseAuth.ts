/**
 * ACCESSO REALE CON SUPABASE (si attiva impostando VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY).
 * - Registrazione con email e password, email di conferma, password dimenticata via email.
 * - Le password non passano mai dal nostro codice server: le gestisce Supabase Auth.
 * - La chiave "anon" è pubblica per progetto; la sicurezza è data dalle regole RLS del database.
 */
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import { AuthError, type AuthService, type AuthUser, type SignUpInput } from './types';
import { emailError, nameError, normalizeEmail, passwordError } from './validation';

const toUser = (u: User): AuthUser => ({
  id: u.id,
  email: u.email ?? '',
  name: (u.user_metadata?.name as string | undefined) || undefined,
  createdAt: u.created_at,
  emailConfirmed: !!u.email_confirmed_at,
});

/** Traduce gli errori di Supabase in messaggi italiani semplici. */
function translate(e: { message?: string; status?: number } | null): AuthError {
  const m = (e?.message ?? '').toLowerCase();
  if (m.includes('invalid login')) return new AuthError('INVALID_CREDENTIALS', 'Email o password non corrette.');
  if (m.includes('already registered') || m.includes('already been registered')) return new AuthError('EMAIL_IN_USE', 'Esiste già un account con questa email. Prova ad accedere.');
  if (m.includes('email not confirmed')) return new AuthError('EMAIL_NOT_CONFIRMED', 'Conferma prima la tua email: ti abbiamo mandato un link.');
  if (m.includes('password')) return new AuthError('WEAK_PASSWORD', 'Password non valida: almeno 8 caratteri con lettere e numeri.');
  if (e?.status === 429 || m.includes('rate')) return new AuthError('TOO_MANY_ATTEMPTS', 'Troppi tentativi. Riprova tra qualche minuto.');
  if (m.includes('fetch') || m.includes('network')) return new AuthError('NETWORK', 'Connessione assente. Riprova.');
  return new AuthError('UNKNOWN', 'Qualcosa è andato storto. Riprova.');
}

export class SupabaseAuth implements AuthService {
  readonly mode = 'supabase' as const;
  private sb: SupabaseClient;

  constructor(url: string, anonKey: string, private redirectUrl: string) {
    this.sb = createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  }

  /** Client condiviso con il repository dei dati (stessa sessione). */
  get client() {
    return this.sb;
  }

  async currentUser() {
    const { data } = await this.sb.auth.getUser();
    return data.user ? toUser(data.user) : null;
  }

  async signUp(input: SignUpInput) {
    const email = normalizeEmail(input.email);
    const err = emailError(email) ?? passwordError(input.password) ?? nameError(input.name ?? '');
    if (err) throw new AuthError('UNKNOWN', err);
    const { data, error } = await this.sb.auth.signUp({
      email,
      password: input.password,
      options: { data: { name: input.name?.trim() || null }, emailRedirectTo: this.redirectUrl },
    });
    if (error) throw translate(error);
    return { user: data.user ? toUser(data.user) : null, needsEmailConfirmation: !data.session };
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.sb.auth.signInWithPassword({ email: normalizeEmail(email), password });
    if (error || !data.user) throw translate(error);
    return toUser(data.user);
  }

  async signOut() {
    await this.sb.auth.signOut();
  }

  async requestPasswordReset(email: string) {
    const { error } = await this.sb.auth.resetPasswordForEmail(normalizeEmail(email), { redirectTo: `${this.redirectUrl}#nuova-password` });
    if (error) throw translate(error);
  }

  async updatePassword(newPassword: string) {
    const err = passwordError(newPassword);
    if (err) throw new AuthError('WEAK_PASSWORD', err);
    const { error } = await this.sb.auth.updateUser({ password: newPassword });
    if (error) throw translate(error);
  }

  async updateName(name: string) {
    const { data, error } = await this.sb.auth.updateUser({ data: { name: name.trim() || null } });
    if (error || !data.user) throw translate(error);
    return toUser(data.user);
  }

  async deleteAccount() {
    // Funzione SQL delete_my_account() (supabase/migrations/0004_auth.sql)
    const { error } = await this.sb.rpc('delete_my_account');
    if (error) throw translate(error);
    await this.sb.auth.signOut();
  }
}
