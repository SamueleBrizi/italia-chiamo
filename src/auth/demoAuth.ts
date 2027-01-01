/**
 * ACCESSO IN MODALITÀ PROVA — account salvati SOLO su questo dispositivo.
 * Funziona davvero (registrazione, accesso, uscita, password dimenticata, cancellazione),
 * ma non sincronizza tra telefoni e non invia email: per questo serve Supabase (supabaseAuth.ts).
 */
import { readJSON, writeJSON } from '@/data/demo/storage';
import { deleteUserData, moveGuestDataTo, setActiveUser } from '@/data/demo/state';
import { hashPassword, randomSalt } from './passwordHash';
import { freshAttempts, isLocked, registerFailure, secondsLeft, type AttemptState } from './throttle';
import { AuthError, type AuthService, type AuthUser, type SignUpInput } from './types';
import { emailError, nameError, normalizeEmail, passwordError } from './validation';

const KEY = 'italia-chiamo:demo-auth:v1';

interface StoredUser extends AuthUser {
  salt: string;
  hash: string;
}

interface Store {
  users: StoredUser[];
  currentUserId: string | null;
  attempts: Record<string, AttemptState>;
  /** Email per cui è stato chiesto il ripristino password (in prova non inviamo email). */
  resetRequested: string[];
}

const load = (): Store => ({ users: [], currentUserId: null, attempts: {}, resetRequested: [], ...readJSON<Partial<Store>>(KEY, {}) });
const save = (s: Store) => writeJSON(KEY, s);
const publicUser = ({ salt: _s, hash: _h, ...u }: StoredUser): AuthUser => u;
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export class DemoAuth implements AuthService {
  readonly mode = 'demo' as const;

  constructor() {
    // All'avvio: i dati letti sono quelli dell'account con cui eri entrato.
    setActiveUser(load().currentUserId);
  }

  async currentUser() {
    const s = load();
    const u = s.users.find((x) => x.id === s.currentUserId);
    return u ? publicUser(u) : null;
  }

  async signUp(input: SignUpInput) {
    await wait(400);
    const email = normalizeEmail(input.email);
    const e = emailError(email) ? new AuthError('INVALID_EMAIL', emailError(email)!) : passwordError(input.password) ? new AuthError('WEAK_PASSWORD', passwordError(input.password)!) : null;
    if (e) throw e;
    if (nameError(input.name ?? '')) throw new AuthError('UNKNOWN', nameError(input.name ?? '')!);
    const s = load();
    if (s.users.some((u) => u.email === email)) throw new AuthError('EMAIL_IN_USE', 'Esiste già un account con questa email. Prova ad accedere.');
    const salt = randomSalt();
    const user: StoredUser = {
      id: `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      email,
      name: input.name?.trim() || undefined,
      createdAt: new Date().toISOString(),
      emailConfirmed: true,
      salt,
      hash: await hashPassword(input.password, salt),
    };
    s.users.push(user);
    s.currentUserId = user.id;
    save(s);
    moveGuestDataTo(user.id); // i progressi fatti da ospite non si perdono
    setActiveUser(user.id);
    return { user: publicUser(user), needsEmailConfirmation: false };
  }

  async signIn(emailRaw: string, password: string) {
    await wait(400);
    const email = normalizeEmail(emailRaw);
    const s = load();
    const now = Date.now();
    const att = s.attempts[email] ?? freshAttempts();
    if (isLocked(att, now)) throw new AuthError('TOO_MANY_ATTEMPTS', `Troppi tentativi. Riprova tra ${secondsLeft(att, now)} secondi.`);
    const u = s.users.find((x) => x.email === email);
    if (!u || (await hashPassword(password, u.salt)) !== u.hash) {
      s.attempts[email] = registerFailure(att, now);
      save(s);
      // Messaggio unico: non riveliamo se l'email esiste.
      throw new AuthError('INVALID_CREDENTIALS', 'Email o password non corrette.');
    }
    delete s.attempts[email];
    s.currentUserId = u.id;
    save(s);
    setActiveUser(u.id);
    return publicUser(u);
  }

  async signOut() {
    const s = load();
    s.currentUserId = null;
    save(s);
    setActiveUser(null);
  }

  async requestPasswordReset(emailRaw: string) {
    await wait(300);
    const email = normalizeEmail(emailRaw);
    if (emailError(email)) throw new AuthError('INVALID_EMAIL', emailError(email)!);
    const s = load();
    if (!s.users.some((u) => u.email === email)) throw new AuthError('USER_NOT_FOUND', 'Nessun account con questa email su questo dispositivo.');
    if (!s.resetRequested.includes(email)) s.resetRequested.push(email);
    save(s);
  }

  async updatePassword(newPassword: string, emailRaw?: string) {
    await wait(300);
    const err = passwordError(newPassword);
    if (err) throw new AuthError('WEAK_PASSWORD', err);
    const s = load();
    const email = emailRaw ? normalizeEmail(emailRaw) : undefined;
    const u = email ? s.users.find((x) => x.email === email && s.resetRequested.includes(email)) : s.users.find((x) => x.id === s.currentUserId);
    if (!u) throw new AuthError('USER_NOT_FOUND', 'Richiesta di ripristino non trovata.');
    u.salt = randomSalt();
    u.hash = await hashPassword(newPassword, u.salt);
    s.resetRequested = s.resetRequested.filter((x) => x !== u.email);
    delete s.attempts[u.email];
    save(s);
  }

  async updateName(name: string) {
    const err = nameError(name);
    if (err) throw new AuthError('UNKNOWN', err);
    const s = load();
    const u = s.users.find((x) => x.id === s.currentUserId);
    if (!u) throw new AuthError('USER_NOT_FOUND', 'Non hai effettuato l’accesso.');
    u.name = name.trim() || undefined;
    save(s);
    return publicUser(u);
  }

  async deleteAccount() {
    const s = load();
    const id = s.currentUserId;
    if (!id) return;
    s.users = s.users.filter((u) => u.id !== id);
    s.currentUserId = null;
    save(s);
    deleteUserData(id);
    setActiveUser(null);
  }
}
