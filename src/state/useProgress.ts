import { repository } from '@/data';
import { computeProgress } from '@/domain/gamification';
import { useAppState } from './AppState';
import { useAsync } from './useAsync';

/** Serie, punti e badge dell'utente, ricalcolati dopo ogni voto o condivisione. */
export function useProgress() {
  const { participation, profile, todayKey, activityTick } = useAppState();
  return useAsync(async () => computeProgress(await repository.getActivityStats(), todayKey), [participation.answers, profile.region, profile.ageBand, todayKey, activityTick]);
}
