import { describe, expect, it } from 'vitest';
import { FRESH_MS, shouldInstallNow } from './autoUpdatePolicy';

describe('aggiornamento automatico', () => {
  it('si applica appena aperta o tornata in primo piano', () => {
    expect(shouldInstallNow(10_000, 5_000)).toBe(true);
    expect(shouldInstallNow(5_000 + FRESH_MS, 5_000)).toBe(true);
  });
  it('non interrompe chi sta usando l’app da un po’', () => {
    expect(shouldInstallNow(5_000 + FRESH_MS + 1, 5_000)).toBe(false);
  });
});
