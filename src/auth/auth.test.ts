import { describe, expect, it } from 'vitest';
import { DemoRepository } from '@/data/demo/demoRepository';
import { dayKeyOf } from '@/domain/dates';
import { DemoAuth } from './demoAuth';
import { isLocked, LOCK_MS, MAX_FAILURES, freshAttempts, registerFailure } from './throttle';
import { AuthError } from './types';
import { emailError, passwordError, passwordStrength } from './validation';

const code = async (p: Promise<unknown>) => {
  try {
    await p;
    return 'OK';
  } catch (e) {
    return e instanceof AuthError ? e.code : `OTHER ${(e as Error).message}`;
  }
};

describe('regole di email e password', () => {
  it('email', () => {
    expect(emailError('nome@esempio.it')).toBeNull();
    expect(emailError(' Nome@Esempio.IT ')).toBeNull();
    expect(emailError('nome@')).not.toBeNull();
  });
  it('password: 8 caratteri, lettere e numeri, niente password banali', () => {
    expect(passwordError('abc12')).not.toBeNull();
    expect(passwordError('abcdefgh')).not.toBeNull();
    expect(passwordError('password1')).not.toBeNull();
    expect(passwordError('roma2027')).toBeNull();
    expect(passwordStrength('roma2027')).toBe(1);
    expect(passwordStrength('Roma-2027-mare')).toBe(3);
  });
});

describe('blocco dopo troppi tentativi', () => {
  it(`${MAX_FAILURES} errori → bloccato per un minuto`, () => {
    let a = freshAttempts();
    for (let i = 0; i < MAX_FAILURES; i++) a = registerFailure(a, 1000);
    expect(isLocked(a, 1000)).toBe(true);
    expect(isLocked(a, 1000 + LOCK_MS + 1)).toBe(false);
  });
});

describe('accesso in prova sul dispositivo', () => {
  it('registrazione, uscita, accesso, password dimenticata, cancellazione', async () => {
    const auth = new DemoAuth();
    const repo = new DemoRepository();

    // progressi da ospite
    await repo.resetLocalData();
    const [q] = await repo.getTodayQuestions(dayKeyOf());
    await repo.castVote(q.id, q.options[0].id);

    expect(await code(auth.signUp({ email: 'mario@esempio.it', password: 'corta' }))).toBe('WEAK_PASSWORD');
    const r = await auth.signUp({ email: 'Mario@Esempio.it', password: 'roma2027', name: 'Mario' });
    expect(r.user).toMatchObject({ email: 'mario@esempio.it', name: 'Mario' });
    // i voti da ospite passano all'account
    expect(await repo.getMyVote(q.id)).not.toBeNull();
    expect(await code(auth.signUp({ email: 'mario@esempio.it', password: 'roma2027' }))).toBe('EMAIL_IN_USE');

    await auth.signOut();
    expect(await auth.currentUser()).toBeNull();
    expect(await repo.getMyVote(q.id)).toBeNull(); // da ospite non vedo i voti dell'account

    expect(await code(auth.signIn('mario@esempio.it', 'sbagliata1'))).toBe('INVALID_CREDENTIALS');
    expect(await code(auth.signIn('nessuno@esempio.it', 'roma2027'))).toBe('INVALID_CREDENTIALS');
    const u = await auth.signIn('MARIO@esempio.it', 'roma2027');
    expect(u.name).toBe('Mario');
    expect(await repo.getMyVote(q.id)).not.toBeNull(); // rientrando ritrovo i miei voti

    await auth.signOut();
    await auth.requestPasswordReset('mario@esempio.it');
    await auth.updatePassword('napoli2027', 'mario@esempio.it');
    expect(await code(auth.signIn('mario@esempio.it', 'roma2027'))).toBe('INVALID_CREDENTIALS');
    expect(await code(auth.signIn('mario@esempio.it', 'napoli2027'))).toBe('OK');

    await auth.deleteAccount();
    expect(await auth.currentUser()).toBeNull();
    expect(await code(auth.signIn('mario@esempio.it', 'napoli2027'))).toBe('INVALID_CREDENTIALS');
  });

  it('blocca dopo 5 password sbagliate', async () => {
    const auth = new DemoAuth();
    await auth.signUp({ email: 'lucia@esempio.it', password: 'torino2027' });
    await auth.signOut();
    for (let i = 0; i < 5; i++) await code(auth.signIn('lucia@esempio.it', 'sbagliata9'));
    expect(await code(auth.signIn('lucia@esempio.it', 'torino2027'))).toBe('TOO_MANY_ATTEMPTS');
  });
});
