import { useQuery } from '@tanstack/react-query';

import { occupationsService } from '../services';

import { occupationKeys } from './occupationKeys';

export function useOccupationHistoryByLand(landId: string) {
  return useQuery({
    queryKey: occupationKeys.historyByLand(landId),
    queryFn: () => occupationsService.historyByLand(landId),
    enabled: Boolean(landId),
  });
}
