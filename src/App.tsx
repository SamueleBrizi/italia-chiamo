import { RouterProvider, useRouter } from '@/app/router';
import { BottomNav } from '@/components/layout/BottomNav';
import { OfflineBanner } from '@/components/layout/OfflineBanner';
import { Toaster } from '@/components/ui/Toaster';
import { ArchiveScreen } from '@/features/archive/ArchiveScreen';
import { GenerationsScreen } from '@/features/generations/GenerationsScreen';
import { BusinessArea } from '@/features/business/BusinessArea';
import { OwnerScreen } from '@/features/owner/OwnerScreen';
import { LegalScreen } from '@/features/legal/LegalScreen';
import { BusinessRegisterScreen } from '@/features/business/register/BusinessRegisterScreen';
import { HomeScreen } from '@/features/home/HomeScreen';
import { LevelScreen } from '@/features/level/LevelScreen';
import { ProfileScreen } from '@/features/profile/ProfileScreen';
import { ProposeScreen } from '@/features/propose/ProposeScreen';
import { QuestionScreen } from '@/features/question/QuestionScreen';
import { ResultsScreen } from '@/features/results/ResultsScreen';
import { WelcomeScreen } from '@/features/welcome/WelcomeScreen';
import { AppStateProvider, useAppState } from '@/state/AppState';
import { AuthProvider } from '@/state/AuthContext';
import { UpdateBanner } from '@/app/updates/UpdateBanner';
import { UpdateProvider } from '@/app/updates/UpdateContext';

/** Mappa rotta → schermata. Per aggiungere una schermata: router.ts (ROUTES) + qui. */
function CurrentScreen() {
  const { route } = useRouter();
  const { profile, sessionStarted } = useAppState();

  // Privacy e termini si leggono anche prima di entrare.
  if (route.name === 'privacy' || route.name === 'termini') return <LegalScreen doc={route.name} />;
  // La registrazione aziendale è raggiungibile dalla schermata iniziale, prima di entrare.
  if (route.name === 'registrazione-azienda') return <BusinessRegisterScreen />;
  // L'app si apre sempre sulla schermata iniziale (come nel progetto grafico).
  if (!sessionStarted || !profile.onboarded || route.name === 'benvenuto') return <WelcomeScreen />;

  switch (route.name) {
    case 'domanda':
      return <QuestionScreen key={route.param} id={route.param ?? ''} />;
    case 'risultati':
      return <ResultsScreen key={route.param} param={route.param ?? ''} />;
    case 'generazioni':
      return <GenerationsScreen />;
    case 'proprietario':
      return <OwnerScreen />;
    case 'azienda':
      return <BusinessArea key={route.param} param={route.param} />;
    case 'archivio':
      return <ArchiveScreen param={route.param} />;
    case 'livello':
      return <LevelScreen />;
    case 'proponi':
      return <ProposeScreen />;
    case 'profilo':
      return <ProfileScreen />;
    case 'oggi':
    default:
      return <HomeScreen />;
  }
}

function Shell() {
  const { ready, profile, sessionStarted } = useAppState();
  const { route } = useRouter();
  if (!ready) return null;
  const fullscreen = !sessionStarted || !profile.onboarded || route.name === 'benvenuto' || route.name === 'registrazione-azienda' || route.name === 'domanda' || route.name === 'privacy' || route.name === 'termini';
  return (
    <>
      <OfflineBanner />
      <CurrentScreen />
      {!fullscreen && <BottomNav />}
      <Toaster />
      <UpdateBanner />
    </>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AuthProvider>
      <UpdateProvider>
        <RouterProvider initial={{ name: 'oggi' }}>
          <Shell />
        </RouterProvider>
      </UpdateProvider>
      </AuthProvider>
    </AppStateProvider>
  );
}
