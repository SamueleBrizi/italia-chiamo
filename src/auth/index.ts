import { APP_CONFIG } from '@/config/appConfig';
import { DemoAuth } from './demoAuth';
import { SupabaseAuth } from './supabaseAuth';
import type { AuthService } from './types';

/**
 * Scelta del servizio di accesso:
 * - con VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY impostati → accesso reale via email
 * - altrimenti → modalità prova (account solo su questo dispositivo)
 */
function createAuth(): AuthService {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (url && key) return new SupabaseAuth(url, key, APP_CONFIG.publicUrl);
  return new DemoAuth();
}

export const auth: AuthService = createAuth();
export * from './types';
