import { useAppState } from '@/state/AppState';
import { useAuth } from '@/state/AuthContext';
import { BusinessAccountCard } from './account/BusinessAccountCard';
import { GuestAccountCard } from './account/GuestAccountCard';
import { UserAccountCard } from './account/UserAccountCard';

/** Riquadro account del Profilo: ospite, cittadino registrato o azienda. */
export function AccountCard() {
  const { account } = useAppState();
  const { user } = useAuth();
  if (account.business) return <BusinessAccountCard />;
  if (user) return <UserAccountCard />;
  return <GuestAccountCard />;
}
