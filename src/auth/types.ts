/** ACCESSO E REGISTRAZIONE — tipi comuni ai due servizi (prova sul dispositivo / Supabase). */

export interface AuthUser {
  id: string;
  email: string;
  /** Nome o soprannome mostrato nell'app (facoltativo). */
  name?: string;
  createdAt: string;
  /** L'email è stata confermata? (con Supabase arriva un'email di conferma) */
  emailConfirmed: boolean;
}

export interface SignUpInput {
  email: string;
  password: string;
  name?: string;
}

export type AuthErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_IN_USE'
  | 'WEAK_PASSWORD'
  | 'INVALID_EMAIL'
  | 'TOO_MANY_ATTEMPTS'
  | 'EMAIL_NOT_CONFIRMED'
  | 'USER_NOT_FOUND'
  | 'NETWORK'
  | 'UNKNOWN';

export class AuthError extends Error {
  constructor(public code: AuthErrorCode, message: string) {
    super(message);
    this.name = 'AuthError';
  }
}

export interface SignUpResult {
  user: AuthUser | null;
  /** True se bisogna confermare l'email prima di entrare (Supabase). */
  needsEmailConfirmation: boolean;
}

/**
 * Contratto del servizio di accesso. Le schermate usano SOLO questo:
 * per passare da prova a reale basta cambiare implementazione in auth/index.ts.
 */
export interface AuthService {
  readonly mode: 'demo' | 'supabase';
  currentUser(): Promise<AuthUser | null>;
  signUp(input: SignUpInput): Promise<SignUpResult>;
  signIn(email: string, password: string): Promise<AuthUser>;
  signOut(): Promise<void>;
  /** Invia (o, in prova, consente) il ripristino della password. */
  requestPasswordReset(email: string): Promise<void>;
  /** Imposta una nuova password (dopo il link ricevuto via email, o in prova). */
  updatePassword(newPassword: string, email?: string): Promise<void>;
  updateName(name: string): Promise<AuthUser>;
  /** Cancella account e dati personali (diritto all'oblio). */
  deleteAccount(): Promise<void>;
}
